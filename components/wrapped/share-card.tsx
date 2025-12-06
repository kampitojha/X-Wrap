"use client";

import { useEffect, useRef } from "react";
import { toPng } from "html-to-image";
import { Button } from "@/components/ui/button";
import { Download, Share2 } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

interface ShareCardProps {
  twitterAccount: {
    name: string | null;
    handle: string;
    avatarUrl: string | null;
  };
  metrics: {
    totalTweets: number;
    totalLikesReceived: number;
    totalRetweetsReceived: number;
    personalityTag: string | null;
  };
}

export function ShareCard({ twitterAccount, metrics }: ShareCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!cardRef.current) return;

    try {
      const dataUrl = await toPng(cardRef.current, {
        width: 1080,
        height: 1920,
        quality: 1,
        pixelRatio: 2,
      });

      const link = document.createElement("a");
      link.download = `twitter-wrapped-${twitterAccount.handle}-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error("Error generating image:", error);
      alert("Failed to generate image. Please try again.");
    }
  };

  const handleShare = async () => {
    if (!cardRef.current) return;

    try {
      const dataUrl = await toPng(cardRef.current, {
        width: 1080,
        height: 1920,
        quality: 1,
        pixelRatio: 2,
      });

      if (navigator.share) {
        const blob = await (await fetch(dataUrl)).blob();
        const file = new File([blob], "twitter-wrapped.png", { type: "image/png" });
        await navigator.share({
          title: "My Twitter Wrapped 2025",
          text: `Check out my Twitter Wrapped! @${twitterAccount.handle}`,
          files: [file],
        });
      } else {
        handleDownload();
      }
    } catch (error) {
      console.error("Error sharing:", error);
      handleDownload();
    }
  };

  return (
    <div className="space-y-4">
      {/* Hidden card for export */}
      <div
        ref={cardRef}
        className="fixed -left-[9999px] w-[1080px] h-[1920px] bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col items-center justify-center p-16 text-white"
      >
        <div className="text-center space-y-8">
          <div className="text-6xl font-bold mb-4">Twitter Wrapped 2025</div>
          <Avatar className="w-48 h-48 mx-auto border-8 border-purple-500">
            <AvatarImage src={twitterAccount.avatarUrl || ""} />
            <AvatarFallback className="text-6xl">
              {twitterAccount.handle[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="space-y-2">
            <div className="text-5xl font-bold">{twitterAccount.name || twitterAccount.handle}</div>
            <div className="text-3xl text-purple-300">@{twitterAccount.handle}</div>
          </div>
          <div className="grid grid-cols-3 gap-8 mt-12">
            <div>
              <div className="text-7xl font-bold text-purple-400">{metrics.totalTweets}</div>
              <div className="text-2xl text-gray-300 mt-2">Tweets</div>
            </div>
            <div>
              <div className="text-7xl font-bold text-pink-400">
                {Math.round(metrics.totalLikesReceived / 1000)}k
              </div>
              <div className="text-2xl text-gray-300 mt-2">Likes</div>
            </div>
            <div>
              <div className="text-7xl font-bold text-cyan-400">
                {Math.round(metrics.totalRetweetsReceived / 1000)}k
              </div>
              <div className="text-2xl text-gray-300 mt-2">Retweets</div>
            </div>
          </div>
          {metrics.personalityTag && (
            <div className="mt-12 space-y-2">
              <div className="text-4xl font-bold text-purple-300">{metrics.personalityTag}</div>
            </div>
          )}
          <div className="text-xl text-gray-400 mt-8">twitterwrapped.app</div>
        </div>
      </div>

      {/* Visible preview */}
      <div className="glass rounded-3xl p-8 space-y-6 text-center">
        <div className="text-2xl font-display font-bold mb-4">Share Your Wrapped</div>
        <div className="flex gap-4 justify-center">
          <Button onClick={handleDownload} className="flex items-center gap-2">
            <Download className="w-4 h-4" />
            Download Image
          </Button>
          <Button onClick={handleShare} variant="outline" className="flex items-center gap-2">
            <Share2 className="w-4 h-4" />
            Share
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">
          Download a 1080x1920 image perfect for Instagram Stories and Twitter posts
        </p>
      </div>
    </div>
  );
}

