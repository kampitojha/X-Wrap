import { createWorker } from "@/lib/queue";
import { analyzeTwitterJob } from "@/lib/workers/analyze-twitter";

// This file should be run as a separate process (e.g., in Railway/Fly.io)
// For development, you can run: tsx workers/index.ts

const worker = createWorker(async (job) => {
  return await analyzeTwitterJob(job);
});

worker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

worker.on("failed", (job, err) => {
  console.error(`Job ${job?.id} failed:`, err);
});

console.log("Worker started. Waiting for jobs...");

