import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/db";
import { wrappedQueue } from "@/lib/queue";
import { subMonths } from "date-fns";

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get user's Twitter account
    const twitterAccount = await prisma.twitterAccount.findFirst({
      where: { userId: session.user.id },
    });

    if (!twitterAccount) {
      return NextResponse.json({ error: "Twitter account not connected" }, { status: 400 });
    }

    // Create wrapped run
    const toDate = new Date();
    const fromDate = subMonths(toDate, 12);

    const wrappedRun = await prisma.wrappedRun.create({
      data: {
        userId: session.user.id,
        twitterAccountId: twitterAccount.id,
        status: "PENDING",
        fromDate,
        toDate,
      },
    });

    // Add job to queue
    await wrappedQueue.add("analyze-twitter", {
      wrappedRunId: wrappedRun.id,
      twitterAccountId: twitterAccount.id,
      accessToken: twitterAccount.accessToken,
      fromDate: fromDate.toISOString(),
      toDate: toDate.toISOString(),
    });

    return NextResponse.json({ runId: wrappedRun.id });
  } catch (error) {
    console.error("Error starting wrapped:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

