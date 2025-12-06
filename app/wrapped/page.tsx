"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { MainLayout } from "@/components/layout/main-layout";
import { AppCard } from "@/components/ui/app-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Sparkles } from "lucide-react";

export default function WrappedListPage() {
  const router = useRouter();
  const [runs, setRuns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Implement API to fetch user's wrapped runs
    setLoading(false);
  }, []);

  const handleStartNew = async () => {
    try {
      const res = await fetch("/api/wrapped/start", { method: "POST" });
      const data = await res.json();
      if (data.runId) {
        router.push(`/wrapped/${data.runId}/processing`);
      }
    } catch (error) {
      console.error("Error starting wrapped:", error);
    }
  };

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-4xl font-display font-bold">My Wrapped</h1>
          <Button onClick={handleStartNew} size="lg">
            Generate New Wrapped
          </Button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto"></div>
          </div>
        ) : runs.length === 0 ? (
          <AppCard className="text-center py-12 space-y-4">
            <Sparkles className="w-16 h-16 mx-auto text-purple-400" />
            <h2 className="text-2xl font-bold">No Wrapped Yet</h2>
            <p className="text-muted-foreground">
              Generate your first Twitter Wrapped to see your year in review!
            </p>
            <Button onClick={handleStartNew} size="lg" className="mt-4">
              Get Started
            </Button>
          </AppCard>
        ) : (
          <div className="grid gap-4">
            {runs.map((run) => (
              <Card key={run.id} className="glass p-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-semibold">
                      Wrapped {new Date(run.createdAt).toLocaleDateString()}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Status: <span className="font-semibold">{run.status}</span>
                    </p>
                  </div>
                  {run.status === "DONE" && (
                    <Button asChild>
                      <Link href={`/wrapped/${run.id}`}>View</Link>
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}

