import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/app/api/auth/[...nextauth]/route";
import { prisma } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const wrappedRun = await prisma.wrappedRun.findFirst({
      where: {
        id: params.id,
        userId: session.user.id,
      },
      include: {
        metrics: true,
        twitterAccount: true,
      },
    });

    if (!wrappedRun || !wrappedRun.metrics) {
      return NextResponse.json({ error: "Wrapped not found" }, { status: 404 });
    }

    // Return data for client-side image generation
    return NextResponse.json({
      twitterAccount: wrappedRun.twitterAccount,
      metrics: wrappedRun.metrics,
    });
  } catch (error) {
    console.error("Error exporting wrapped:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

