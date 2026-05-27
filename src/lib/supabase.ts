import { createClient, SupabaseClient } from "@supabase/supabase-js";

function getSupabaseAdmin(): SupabaseClient {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}

// --- Purchases ---

export async function getUserPurchases(userId: string) {
  const db = getSupabaseAdmin();
  const { data, error } = await db
    .from("purchases")
    .select("*")
    .eq("user_id", userId)
    .eq("status", "paid")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function createPurchaseRecord(params: {
  userId: string;
  pathSlug: string | null;
  isPro: boolean;
  amountPaise: number;
  razorpayOrderId: string;
}) {
  const db = getSupabaseAdmin();
  const { data, error } = await db
    .from("purchases")
    .insert({
      user_id: params.userId,
      path_slug: params.pathSlug,
      is_pro: params.isPro,
      amount_paise: params.amountPaise,
      razorpay_order_id: params.razorpayOrderId,
      status: "pending",
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function markPurchasePaid(params: {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}) {
  const db = getSupabaseAdmin();
  const { data, error } = await db
    .from("purchases")
    .update({
      razorpay_payment_id: params.razorpayPaymentId,
      razorpay_signature: params.razorpaySignature,
      status: "paid",
    })
    .eq("razorpay_order_id", params.razorpayOrderId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function getPurchaseByOrderId(razorpayOrderId: string) {
  const db = getSupabaseAdmin();
  const { data } = await db
    .from("purchases")
    .select("user_id, path_slug, is_pro")
    .eq("razorpay_order_id", razorpayOrderId)
    .single();
  return data;
}

// --- Progress ---

export async function getUserProgress(userId: string, pathSlug: string) {
  const db = getSupabaseAdmin();
  const { data } = await db
    .from("progress")
    .select("*")
    .eq("user_id", userId)
    .eq("path_slug", pathSlug)
    .single();

  return data ?? { completed_resources: [] as string[], current_index: 0 };
}

export async function upsertProgress(params: {
  userId: string;
  pathSlug: string;
  completedResources: string[];
  currentIndex: number;
}) {
  const db = getSupabaseAdmin();
  const { error } = await db.from("progress").upsert(
    {
      user_id: params.userId,
      path_slug: params.pathSlug,
      completed_resources: params.completedResources,
      current_index: params.currentIndex,
    },
    { onConflict: "user_id,path_slug" }
  );

  if (error) throw error;
}
