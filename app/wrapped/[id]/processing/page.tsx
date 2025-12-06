"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { MainLayout } from "@/components/layout/main-layout";
import { AppCard } from "@/components/ui/app-card";
import { motion } from "framer-motion";

const loadingMessages = [
  "Reading your tweets...",
  "Counting likes...",
  "Analyzing engagement...",
  "Judging your memes...",
  "Finding your top moments...",
  "Calculating your personality...",
  "Almost done...",
];

export default function ProcessingPage() {
  const params = useParams();
  const router = useRouter();
  const [messageIndex, setMessageIndex] = useState(0);
  const [status, setStatus] = useState<string>("PENDING");

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 2000);

    const statusInterval = setInterval(async () => {
      try {
        const res = await fetch(`/api/wrapped/status?runId=${params.id}`);
        const data = await res.json();
        setStatus(data.status);

        if (data.status === "DONE") {
          clearInterval(statusInterval);
          clearInterval(messageInterval);
          router.push(`/wrapped/${params.id}`);
        } else if (data.status === "FAILED") {
          clearInterval(statusInterval);
          clearInterval(messageInterval);
          router.push("/?error=failed");
        }
      } catch (error) {
        console.error("Error checking status:", error);
      }
    }, 3000);

    return () => {
      clearInterval(messageInterval);
      clearInterval(statusInterval);
    };
  }, [params.id, router]);

  return (
    <MainLayout>
      <div className="min-h-screen flex items-center justify-center p-4">
        <AppCard className="max-w-md w-full text-center space-y-8">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="w-20 h-20 border-4 border-purple-500 border-t-transparent rounded-full mx-auto"
          />
          <div className="space-y-2">
            <h2 className="text-2xl font-display font-bold">Creating Your Wrapped</h2>
            <motion.p
              key={messageIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-muted-foreground"
            >
              {loadingMessages[messageIndex]}
            </motion.p>
          </div>
          <div className="text-sm text-muted-foreground">
            Status: <span className="font-semibold text-purple-400">{status}</span>
          </div>
        </AppCard>
      </div>
    </MainLayout>
  );
}

