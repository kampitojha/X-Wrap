import { TwitterApi } from "twitter-api-v2";
import { prisma } from "@/lib/db";
import type { Job } from "bullmq";

interface AnalyzeJobData {
  wrappedRunId: string;
  twitterAccountId: string;
  accessToken: string | null;
  fromDate: string;
  toDate: string;
}

export async function analyzeTwitterJob(job: Job<AnalyzeJobData>) {
  const { wrappedRunId, twitterAccountId, accessToken, fromDate, toDate } = job.data;

  try {
    // Update status to PROCESSING
    await prisma.wrappedRun.update({
      where: { id: wrappedRunId },
      data: { status: "PROCESSING" },
    });

    if (!accessToken) {
      throw new Error("Access token not available");
    }

    // Initialize Twitter client
    const client = new TwitterApi(accessToken);

    // Fetch tweets from the last 12 months
    const fromDateObj = new Date(fromDate);
    const toDateObj = new Date(toDate);

    let allTweets: any[] = [];
    let paginationToken: string | undefined;

    // Fetch tweets (pagination)
    do {
      const response = await client.v2.userTimeline(twitterAccountId, {
        max_results: 100,
        pagination_token: paginationToken,
        start_time: fromDateObj.toISOString(),
        end_time: toDateObj.toISOString(),
        "tweet.fields": ["created_at", "public_metrics", "text", "author_id"],
        expansions: ["author_id"],
      });

      allTweets = [...allTweets, ...response.data.data];
      paginationToken = response.meta.next_token;
    } while (paginationToken && allTweets.length < 3200); // Twitter API limit

    // Calculate metrics
    const totalTweets = allTweets.length;
    let totalLikesReceived = 0;
    let totalRetweetsReceived = 0;
    let mostLikedTweet = allTweets[0];
    let mostRetweetedTweet = allTweets[0];

    const monthlyActivity: Record<string, number> = {};
    const dayCounts: Record<string, number> = {};
    const hourCounts: Record<number, number> = {};

    for (const tweet of allTweets) {
      const likes = tweet.public_metrics?.like_count || 0;
      const retweets = tweet.public_metrics?.retweet_count || 0;
      const replies = tweet.public_metrics?.reply_count || 0;

      totalLikesReceived += likes;
      totalRetweetsReceived += retweets;

      if (likes > (mostLikedTweet?.public_metrics?.like_count || 0)) {
        mostLikedTweet = tweet;
      }
      if (retweets > (mostRetweetedTweet?.public_metrics?.retweet_count || 0)) {
        mostRetweetedTweet = tweet;
      }

      const date = new Date(tweet.created_at);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      monthlyActivity[monthKey] = (monthlyActivity[monthKey] || 0) + 1;

      const dayName = date.toLocaleDateString("en-US", { weekday: "long" });
      dayCounts[dayName] = (dayCounts[dayName] || 0) + 1;

      const hour = date.getHours();
      hourCounts[hour] = (hourCounts[hour] || 0) + 1;
    }

    const activeDay = Object.entries(dayCounts).reduce((a, b) =>
      dayCounts[a[0]] > dayCounts[b[0]] ? a : b
    )[0];

    const activeHour = Object.entries(hourCounts).reduce((a, b) =>
      hourCounts[Number(a[0])] > hourCounts[Number(b[0])] ? a : b
    )[0];

    // Simple topic detection (keyword-based)
    const topicKeywords: Record<string, string[]> = {
      ai: ["ai", "artificial intelligence", "machine learning", "ml", "gpt", "llm"],
      coding: ["code", "programming", "developer", "javascript", "python", "react", "nextjs"],
      startup: ["startup", "founder", "entrepreneur", "business", "vc", "funding"],
      finance: ["crypto", "bitcoin", "stock", "trading", "invest", "money"],
      tech: ["tech", "technology", "software", "app", "product"],
    };

    const topicDistribution: Record<string, number> = {};
    for (const tweet of allTweets) {
      const text = tweet.text?.toLowerCase() || "";
      for (const [topic, keywords] of Object.entries(topicKeywords)) {
        for (const keyword of keywords) {
          if (text.includes(keyword)) {
            topicDistribution[topic] = (topicDistribution[topic] || 0) + 1;
            break;
          }
        }
      }
    }

    // Personality detection
    let personalityTag = "The Creator";
    let personalityDescription = "You're a creative soul who shares your thoughts with the world.";

    const avgTweetsPerDay = totalTweets / 365;
    const nightTweets = Object.entries(hourCounts)
      .filter(([h]) => Number(h) >= 22 || Number(h) <= 2)
      .reduce((sum, [, count]) => sum + count, 0);
    const nightRatio = nightTweets / totalTweets;

    if (nightRatio > 0.3) {
      personalityTag = "The Night Owl";
      personalityDescription = "You're most active when the world sleeps. Late-night thoughts are your specialty.";
    } else if (avgTweetsPerDay > 5) {
      personalityTag = "The Power User";
      personalityDescription = "You're always sharing, always engaging. Twitter is your second home.";
    } else if (totalLikesReceived / totalTweets > 50) {
      personalityTag = "The Influencer";
      personalityDescription = "Your tweets resonate. People love what you have to say.";
    }

    // Engagement score
    const engagementScore =
      (totalLikesReceived * 1 + totalRetweetsReceived * 2) / Math.max(totalTweets, 1);

    // Top tweets (by engagement)
    const topTweets = allTweets
      .sort(
        (a, b) =>
          (b.public_metrics?.like_count || 0) - (a.public_metrics?.like_count || 0)
      )
      .slice(0, 5)
      .map((t) => ({
        id: t.id,
        text: t.text,
        likes: t.public_metrics?.like_count || 0,
        retweets: t.public_metrics?.retweet_count || 0,
        createdAt: t.created_at,
      }));

    // Save metrics
    await prisma.wrappedMetrics.create({
      data: {
        wrappedRunId,
        totalTweets,
        totalLikesReceived,
        totalRetweetsReceived,
        mostLikedTweetId: mostLikedTweet?.id,
        mostRetweetedTweetId: mostRetweetedTweet?.id,
        activeDay,
        activeHour: Number(activeHour),
        engagementScore,
        topicDistribution: topicDistribution as any,
        monthlyActivity: monthlyActivity as any,
        topTweets: topTweets as any,
        personalityTag,
        personalityDescription,
      },
    });

    // Update status to DONE
    await prisma.wrappedRun.update({
      where: { id: wrappedRunId },
      data: { status: "DONE" },
    });

    return { success: true, tweetCount: totalTweets };
  } catch (error) {
    console.error("Error analyzing Twitter:", error);
    await prisma.wrappedRun.update({
      where: { id: wrappedRunId },
      data: { status: "FAILED" },
    });
    throw error;
  }
}

