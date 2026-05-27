import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { createOrder } from "@/lib/razorpay";
import { createPurchaseRecord } from "@/lib/supabase";
import { getPath, PRO_FOUNDER_PRICE_INR } from "@/lib/data";

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { pathSlug, isPro } = await req.json();

  let amountPaise: number;
  let description: string;
  let name: string;

  if (isPro) {
    amountPaise = PRO_FOUNDER_PRICE_INR * 100;
    description = "Pro Lifetime — All current + future paths";
    name = "Pro Lifetime";
  } else if (pathSlug) {
    const path = getPath(pathSlug);
    if (!path || path.tier === "free") {
      return NextResponse.json({ error: "Invalid path" }, { status: 400 });
    }
    if (!path.priceInr) {
      return NextResponse.json({ error: "No price set for path" }, { status: 400 });
    }
    amountPaise = path.priceInr * 100;
    description = path.name;
    name = path.name;
  } else {
    return NextResponse.json({ error: "pathSlug or isPro required" }, { status: 400 });
  }

  const receipt = `rcpt_${userId.slice(-8)}_${Date.now()}`;

  const order = await createOrder({
    amountPaise,
    receipt,
    notes: {
      user_id: userId,
      path_slug: pathSlug ?? "",
      is_pro: String(!!isPro),
    },
  });

  await createPurchaseRecord({
    userId,
    pathSlug: isPro ? null : pathSlug,
    isPro: !!isPro,
    amountPaise,
    razorpayOrderId: order.id,
  });

  return NextResponse.json({
    orderId: order.id,
    amount: amountPaise,
    currency: "INR",
    name,
    description,
  });
}
