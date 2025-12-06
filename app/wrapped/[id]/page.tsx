"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { AppCard } from "@/components/ui/app-card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { MainLayout } from "@/components/layout/main-layout";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ShareCard } from "@/components/wrapped/share-card";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#8b5cf6", "#ec4899", "#06b6d4", "#f59e0b", "#10b981"];

export default function WrappedPage() {
  const params = useParams();
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    fetch(`/api/wrapped/${params.id}`)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [params.id]);

  if (loading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto"></div>
            <p className="text-muted-foreground">Loading your wrapped...</p>
          </div>
        </div>
      </MainLayout>
    );
  }

  if (!data || !data.metrics) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center space-y-4">
            <p className="text-xl">Wrapped not found or not ready</p>
            <Button onClick={() => router.push("/")}>Go Home</Button>
          </div>
        </div>
      </MainLayout>
    );
  }

  const { metrics, twitterAccount } = data;
  const totalSteps = 8;

  const monthlyData = metrics.monthlyActivity
    ? Object.entries(metrics.monthlyActivity).map(([month, count]) => ({
        month: month.split("-")[1],
        tweets: count,
      }))
    : [];

  const topicData = metrics.topicDistribution
    ? Object.entries(metrics.topicDistribution).map(([name, value]) => ({
        name,
        value,
      }))
    : [];

  const topTweets = metrics.topTweets || [];

  const renderCard = () => {
    switch (currentStep) {
      case 0:
        return (
          <AppCard className="text-center space-y-6">
            <Avatar className="w-24 h-24 mx-auto border-4 border-purple-500">
              <AvatarImage src={twitterAccount.avatarUrl || ""} />
              <AvatarFallback>{twitterAccount.handle[0]?.toUpperCase()}</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-4xl font-display font-bold mb-2">
                {twitterAccount.name || twitterAccount.handle}, here&apos;s your 2025 Twitter
                Wrapped 👑
              </h2>
              <p className="text-muted-foreground text-lg">@{twitterAccount.handle}</p>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div>
                <div className="text-3xl font-bold text-purple-400">{metrics.totalTweets}</div>
                <div className="text-sm text-muted-foreground">Tweets</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-pink-400">
                  {metrics.totalLikesReceived.toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">Likes</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-cyan-400">
                  {metrics.totalRetweetsReceived.toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">Retweets</div>
              </div>
            </div>
          </AppCard>
        );

      case 1:
        return (
          <AppCard className="space-y-6">
            <h2 className="text-3xl font-display font-bold text-center">Your Activity</h2>
            <div className="text-center space-y-2">
              <div className="text-5xl font-bold">{metrics.totalTweets}</div>
              <p className="text-muted-foreground">Total tweets this year</p>
              <p className="text-lg">
                That&apos;s about{" "}
                <span className="font-bold text-purple-400">
                  {Math.round(metrics.totalTweets / 365)}
                </span>{" "}
                tweets per day
              </p>
            </div>
            {monthlyData.length > 0 && (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1f2937", border: "1px solid #374151" }}
                    />
                    <Bar dataKey="tweets" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </AppCard>
        );

      case 2:
        return (
          <AppCard className="space-y-6">
            <h2 className="text-3xl font-display font-bold text-center">Engagement</h2>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-4 glass rounded-2xl">
                <div className="text-4xl font-bold text-pink-400">
                  {metrics.totalLikesReceived.toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground mt-2">Total Likes</div>
              </div>
              <div className="text-center p-4 glass rounded-2xl">
                <div className="text-4xl font-bold text-cyan-400">
                  {metrics.totalRetweetsReceived.toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground mt-2">Total Retweets</div>
              </div>
            </div>
            <div className="text-center p-6 glass rounded-2xl">
              <div className="text-2xl font-bold mb-2">Engagement Score</div>
              <div className="text-5xl font-bold text-purple-400">
                {Math.round(metrics.engagementScore)}
              </div>
            </div>
          </AppCard>
        );

      case 3:
        return (
          <AppCard className="space-y-6">
            <h2 className="text-3xl font-display font-bold text-center">Your Top Tweet</h2>
            {topTweets[0] && (
              <div className="p-6 glass rounded-2xl space-y-4">
                <p className="text-lg">{topTweets[0].text}</p>
                <div className="flex justify-between items-center text-sm text-muted-foreground">
                  <span>❤️ {topTweets[0].likes.toLocaleString()} likes</span>
                  <span>🔄 {topTweets[0].retweets.toLocaleString()} retweets</span>
                </div>
              </div>
            )}
            <p className="text-center text-muted-foreground">This tweet carried your year 🔥</p>
          </AppCard>
        );

      case 4:
        return (
          <AppCard className="space-y-6">
            <h2 className="text-3xl font-display font-bold text-center">Your Topics</h2>
            {topicData.length > 0 ? (
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={topicData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {topicData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1f2937", border: "1px solid #374151" }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="text-center text-muted-foreground">No topic data available</p>
            )}
          </AppCard>
        );

      case 5:
        return (
          <AppCard className="space-y-6">
            <h2 className="text-3xl font-display font-bold text-center">Your Patterns</h2>
            <div className="space-y-4">
              <div className="p-4 glass rounded-2xl">
                <div className="text-sm text-muted-foreground mb-1">Most Active Day</div>
                <div className="text-2xl font-bold">{metrics.activeDay}</div>
              </div>
              <div className="p-4 glass rounded-2xl">
                <div className="text-sm text-muted-foreground mb-1">Most Active Hour</div>
                <div className="text-2xl font-bold">
                  {metrics.activeHour !== null
                    ? `${metrics.activeHour}:00 - ${metrics.activeHour + 1}:00`
                    : "N/A"}
                </div>
              </div>
            </div>
          </AppCard>
        );

      case 6:
        return (
          <AppCard className="space-y-6 text-center">
            <h2 className="text-3xl font-display font-bold">Your Twitter Personality</h2>
            <div className="p-8 glass rounded-2xl">
              <div className="text-4xl font-bold text-purple-400 mb-4">
                {metrics.personalityTag || "The Creator"}
              </div>
              <p className="text-lg text-muted-foreground">
                {metrics.personalityDescription ||
                  "You're a creative soul who shares your thoughts with the world."}
              </p>
            </div>
          </AppCard>
        );

      case 7:
        return (
          <div>
            <ShareCard
              twitterAccount={twitterAccount}
              metrics={metrics}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <MainLayout>
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-4xl w-full space-y-6">
          {/* Step Indicator */}
          <div className="flex justify-center items-center gap-2 mb-4">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                className={`h-2 rounded-full transition-all ${
                  i === currentStep
                    ? "w-8 bg-purple-500"
                    : i < currentStep
                      ? "w-2 bg-purple-500/50"
                      : "w-2 bg-gray-700"
                }`}
              />
            ))}
          </div>

          {/* Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              {renderCard()}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between items-center">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              className="flex items-center gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </Button>
            <div className="text-sm text-muted-foreground">
              {currentStep + 1} / {totalSteps}
            </div>
            <Button
              onClick={() => setCurrentStep(Math.min(totalSteps - 1, currentStep + 1))}
              disabled={currentStep === totalSteps - 1}
              className="flex items-center gap-2"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

