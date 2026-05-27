import { notFound, redirect } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import PathViewerClient from "./PathViewerClient";
import { getPath, hasAccess } from "@/lib/data";
import { getUserPurchases, getUserProgress } from "@/lib/supabase";

export default async function PathViewerPage({ params }: { params: { slug: string } }) {
  const path = getPath(params.slug);
  if (!path) notFound();

  const { userId } = await auth();

  // Free paths: redirect to sign-in to save progress, but allow access
  let userHasAccess = path.tier === "free";
  let unlockedSlugs: string[] = [];
  let isPro = false;
  let initialProgress = { completed_resources: [] as string[], current_index: 0 };

  if (userId) {
    const purchases = await getUserPurchases(userId);
    unlockedSlugs = purchases.filter((p) => !p.is_pro).map((p) => p.path_slug!);
    isPro = purchases.some((p) => p.is_pro);
    userHasAccess = hasAccess(unlockedSlugs, isPro, path);
    initialProgress = await getUserProgress(userId, path.slug);
  } else if (path.tier === "paid") {
    redirect(`/sign-in?redirect_url=/paths/${path.slug}/learn`);
  }

  if (!userHasAccess) {
    redirect(`/paths/${path.slug}`);
  }

  return (
    <PathViewerClient
      path={path}
      userId={userId ?? null}
      initialCompleted={initialProgress.completed_resources}
      initialCurrentIndex={initialProgress.current_index}
    />
  );
}
