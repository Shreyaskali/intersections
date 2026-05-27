import { Suspense } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getPath } from "@/lib/data";

function SuccessContent({ searchParams }: { searchParams: Record<string, string> }) {
  const isPro = searchParams.pro === "1";
  const pathSlug = searchParams.path;
  const path = pathSlug ? getPath(pathSlug) : undefined;

  return (
    <>
      <Nav />
      <main className="page-fade-in" style={{ flex: 1 }}>
        <div className="container-narrow" style={{ padding: "80px var(--gutter)", textAlign: "center" }}>
          <div
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: 24,
            }}
          >
            Payment confirmed
          </div>

          <h1 className="display" style={{ fontSize: "clamp(48px, 8vw, 80px)", marginBottom: 24 }}>
            You&apos;re in.
          </h1>

          <p style={{ fontSize: 18, color: "var(--ink-2)", maxWidth: 480, margin: "0 auto 40px" }}>
            {isPro
              ? "Pro Lifetime unlocked. Every current and future path is yours."
              : path
              ? `${path.name} is now unlocked. Yours forever.`
              : "Your purchase is confirmed."}
          </p>

          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            {path && !isPro ? (
              <Link href={`/paths/${path.slug}/learn`} className="btn btn-primary btn-lg btn-arrow">
                Start learning
              </Link>
            ) : null}
            <Link href="/account" className="btn btn-secondary btn-lg">
              {isPro ? "Browse all your paths →" : "Go to my library"}
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default function SuccessPage({
  searchParams,
}: {
  searchParams: Record<string, string>;
}) {
  return (
    <Suspense>
      <SuccessContent searchParams={searchParams} />
    </Suspense>
  );
}
