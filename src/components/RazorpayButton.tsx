"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface Props {
  pathSlug?: string;
  isPro?: boolean;
  label: string;
  className?: string;
  style?: React.CSSProperties;
}

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => { open(): void };
  }
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: RazorpayResponse) => void;
  prefill?: { name?: string; email?: string };
  theme?: { color?: string };
  modal?: { ondismiss?: () => void };
}

interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window !== "undefined" && window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function RazorpayButton({ pathSlug, isPro, label, className, style }: Props) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handlePayment = async () => {
    setLoading(true);
    try {
      const loaded = await loadRazorpayScript();
      if (!loaded) {
        alert("Failed to load payment. Check your connection and try again.");
        return;
      }

      const res = await fetch("/api/payment/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pathSlug, isPro }),
      });

      if (!res.ok) {
        const err = await res.json();
        if (res.status === 401) {
          router.push("/sign-in");
          return;
        }
        throw new Error(err.error || "Order creation failed");
      }

      const { orderId, amount, currency, description } = await res.json();

      const rzp = new window.Razorpay({
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
        amount,
        currency,
        name: "Intersections",
        description,
        order_id: orderId,
        handler: async (response) => {
          const verifyRes = await fetch("/api/payment/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            }),
          });

          if (verifyRes.ok) {
            const { pathSlug: slug, isPro: pro } = await verifyRes.json();
            if (pro) {
              router.push("/success?pro=1");
            } else {
              router.push(`/success?path=${slug}`);
            }
          } else {
            alert("Payment verification failed. Contact support with your payment ID.");
          }
        },
        theme: { color: "#1a1a1a" },
        modal: {
          ondismiss: () => setLoading(false),
        },
      });

      rzp.open();
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handlePayment}
      disabled={loading}
      className={className ?? "btn btn-primary btn-lg btn-arrow"}
      style={style}
    >
      {loading ? "Loading…" : label}
    </button>
  );
}
