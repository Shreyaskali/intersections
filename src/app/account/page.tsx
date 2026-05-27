import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import DomainTag from "@/components/DomainTag";
import RazorpayButton from "@/components/RazorpayButton";
import { PATHS, getPath, hasAccess, PRO_FOUNDER_PRICE_INR } from "@/lib/data";
import { getUserPurchases, getUserProgress } from "@/lib/supabase";

export default async function AccountPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const purchases = await getUserPurchases(userId);
  const isPro = purchases.some((p) => p.is_pro);
  const unlockedSlugs = purchases.filter((p) => !p.is_pro).map((p) => p.path_slug!);

  const accessiblePaths = PATHS.filter((p) => hasAccess(unlockedSlugs, isPro, p));

  const progressData = await Promise.all(
    accessiblePaths.map(async (p) => ({
      path: p,
      progress: await getUserProgress(userId, p.slug),
    }))
  );

  const paidPurchases = purchases.filter((p) => !p.is_pro && p.path_slug);

  return (
    <>
      <Nav />
      <main className="page-fade-in" style={{ flex: 1 }}>
        <div className="container">
          <header className="account-head">
            <div>
              <div className="account-sub">Welcome back</div>
              <h1 className="account-greeting">Your library.</h1>
            </div>
            <div className="account-pro">
              {isPro ? (
                <>
                  <span className="badge badge-pro">
                    <span className="badge-dot" />
                    Pro Lifetime
                  </span>
                  <span className="mono-sm">All current + future paths included</span>
                </>
              ) : (
                <RazorpayButton
                  isPro
                  label={`Upgrade to Pro · ₹${PRO_FOUNDER_PRICE_INR.toLocaleString("en-IN")}`}
                  className="btn btn-primary btn-arrow"
                />
              )}
            </div>
          </header>

          {/* My Paths */}
          <section className="account-section">
            <div className="section-eyebrow">My paths · {accessiblePaths.length}</div>
            <h2 className="display" style={{ fontSize: 36, margin: "0 0 32px", letterSpacing: "-0.02em" }}>
              Where you left off.
            </h2>

            {accessiblePaths.length === 0 ? (
              <div style={{ padding: 60, textAlign: "center", border: "1px dashed var(--line-strong)", borderRadius: 3 }}>
                <div className="display" style={{ fontSize: 24, marginBottom: 8 }}>You haven&apos;t started any paths yet.</div>
                <Link href="/paths" className="btn btn-secondary" style={{ marginTop: 16 }}>
                  Browse paths
                </Link>
              </div>
            ) : (
              <div className="account-paths">
                {progressData.map(({ path, progress }) => {
                  const total = path.resources.length || path.count;
                  const done = progress.completed_resources.length;
                  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

                  return (
                    <Link key={path.slug} href={`/paths/${path.slug}/learn`} className="account-path" style={{ textDecoration: "none" }}>
                      <div className="tag-row" style={{ marginBottom: 12 }}>
                        {path.domains.map((d) => <DomainTag key={d} domain={d} />)}
                        {path.tier === "free" && <span className="badge badge-free">Free</span>}
                      </div>
                      <div className="account-path-title">{path.name}</div>
                      <div style={{ marginTop: 12 }}>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            fontFamily: "var(--font-mono)",
                            fontSize: 10,
                            letterSpacing: "0.06em",
                            textTransform: "uppercase",
                            color: "var(--ink-mute)",
                            marginBottom: 8,
                          }}
                        >
                          <span>{done} of {total}</span>
                          <span>{pct}%</span>
                        </div>
                        <div className="progress-bar-track">
                          <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </section>

          {/* Purchase history */}
          {paidPurchases.length > 0 && (
            <section className="account-section">
              <div className="section-eyebrow">Purchase history</div>
              <h2 className="display" style={{ fontSize: 28, margin: "0 0 24px", letterSpacing: "-0.02em" }}>
                Your unlocks.
              </h2>
              <div className="purchase-list">
                {isPro && (
                  <div className="purchase-row">
                    <div>
                      <div className="purchase-row-name">Pro Lifetime</div>
                      <div className="purchase-row-meta">All current + future paths</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                      <span className="purchase-row-meta">
                        ₹{PRO_FOUNDER_PRICE_INR.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                )}
                {paidPurchases.map((pur) => {
                  const path = getPath(pur.path_slug!);
                  return (
                    <div key={pur.id} className="purchase-row">
                      <div>
                        <div className="purchase-row-name">{path?.name ?? pur.path_slug}</div>
                        <div className="purchase-row-meta">
                          {new Date(pur.created_at).toLocaleDateString("en-IN", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </div>
                      </div>
                      <span className="purchase-row-meta">
                        ₹{(pur.amount_paise / 100).toLocaleString("en-IN")}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
