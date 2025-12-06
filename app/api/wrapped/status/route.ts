import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const searchParams = request.nextUrl.searchParams;
    const runId = searchParams.get("runId");

    if (!runId) {
      return NextResponse.json({ error: "runId is required" }, { status: 400 });
    }

    const wrappedRun = await prisma.wrappedRun.findFirst({
      where: {
        id: runId,
        userId: session.user.id,
      },
      include: {
        metrics: true,
      },
    });

    if (!wrappedRun) {
      return NextResponse.json({ error: "Wrapped run not found" }, { status: 404 });
    }

    return NextResponse.json({
      status: wrappedRun.status,
      metrics: wrappedRun.metrics,
    });
  } catch (error) {
    console.error("Error getting wrapped status:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

