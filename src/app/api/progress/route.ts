import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { upsertProgress } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { pathSlug, completedResources, currentIndex } = await req.json();

  await upsertProgress({ userId, pathSlug, completedResources, currentIndex });

  return NextResponse.json({ ok: true });
}
