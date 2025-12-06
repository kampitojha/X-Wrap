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

    if (!wrappedRun) {
      return NextResponse.json({ error: "Wrapped run not found" }, { status: 404 });
    }

    if (wrappedRun.status !== "DONE") {
      return NextResponse.json({ error: "Wrapped not ready yet" }, { status: 400 });
    }

    return NextResponse.json(wrappedRun);
  } catch (error) {
    console.error("Error getting wrapped:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

