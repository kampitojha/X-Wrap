import { Queue, Worker } from "bullmq";
import { redis } from "./redis";

export const wrappedQueue = new Queue("wrapped-analysis", {
  connection: redis,
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: "exponential",
      delay: 2000,
    },
  },
});

// Worker will be initialized in a separate file
export function createWorker(processor: (job: any) => Promise<any>) {
  return new Worker("wrapped-analysis", processor, {
    connection: redis,
    concurrency: 5,
  });
}

