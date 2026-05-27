export type DomainKey = "ai" | "finance" | "cloud" | "arch" | "lead" | "entre" | "wm" | "sc";
export type PathTier = "free" | "paid";
export type PurchaseStatus = "pending" | "paid" | "failed";

// Resource format drives how it's rendered in the viewer:
// - YouTube / Video → embedded iframe
// - Article / PDF / Talk / Course → opens in new tab
// - Book → Amazon.in affiliate link in new tab
export type ResourceFormat = "YouTube" | "Video" | "Article" | "PDF" | "Talk" | "Course" | "Book";

export interface Domain {
  key: DomainKey;
  label: string;
  cls: string;
}

export interface Resource {
  id: string;
  title: string;
  source: string;
  format: ResourceFormat;
  duration: string;
  url?: string;          // YouTube URL, article URL, or Amazon.in affiliate link
  note?: string;
}

export interface Path {
  slug: string;
  name: string;
  domains: DomainKey[];
  tier: PathTier;
  tagline: string;
  count: number;
  hours: number;
  updated: string;
  price: number | null;
  priceInr: number | null;
  flagship?: boolean;
  outcomes: string[];
  personas: { title: string; desc: string }[];
  resources: Resource[];
}

export interface Purchase {
  id: string;
  user_id: string;
  path_slug: string | null;
  is_pro: boolean;
  amount_paise: number;
  currency: string;
  razorpay_order_id: string;
  razorpay_payment_id: string | null;
  status: PurchaseStatus;
  created_at: string;
}

export interface Progress {
  user_id: string;
  path_slug: string;
  completed_resources: string[];
  current_index: number;
}

export interface UserAccess {
  unlockedSlugs: string[];
  isPro: boolean;
}

export interface RazorpayOrder {
  id: string;
  amount: number;
  currency: string;
}
