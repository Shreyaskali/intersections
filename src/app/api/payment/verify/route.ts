import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { verifyRazorpaySignature } from "@/lib/razorpay";
import { markPurchasePaid, getPurchaseByOrderId } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { razorpayOrderId, razorpayPaymentId, razorpaySignature } = await req.json();

  const isValid = verifyRazorpaySignature({
    orderId: razorpayOrderId,
    paymentId: razorpayPaymentId,
    signature: razorpaySignature,
  });

  if (!isValid) {
    return NextResponse.json({ error: "Invalid payment signature" }, { status: 400 });
  }

  const purchase = await getPurchaseByOrderId(razorpayOrderId);

  if (!purchase || purchase.user_id !== userId) {
    return NextResponse.json({ error: "Purchase not found" }, { status: 404 });
  }

  await markPurchasePaid({
    razorpayOrderId,
    razorpayPaymentId,
    razorpaySignature,
  });

  return NextResponse.json({
    pathSlug: purchase.path_slug,
    isPro: purchase.is_pro,
  });
}
