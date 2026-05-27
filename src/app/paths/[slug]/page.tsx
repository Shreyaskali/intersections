import { notFound } from "next/navigation";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import DomainTag from "@/components/DomainTag";
import PathCard from "@/components/PathCard";
import RazorpayButton from "@/components/RazorpayButton";
import { getPath, relatedPaths, DOMAINS, hasAccess } from "@/lib/data";
import { getUserPurchases } from "@/lib/supabase";
import type { Resource } from "@/types";

const FORMAT_ICONS: Record<string, string> = {
  Video: "▶",
  Article: "◈",
  PDF: "⬡",
  Talk: "◎",
  Course: "◇",
};

function ResourcePreviewRow({ resource, index, locked }: { resource: Resource; index: number; locked: boolean }) {
  return (
    <div className={`resource-row ${locked ? "resource-locked" : ""}`}>
      <div className="resource-num">{String(index + 1).padStart(2, "0")}</div>
      <div className="resource-body">
        <div className="resource-title">{resource.title}</div>
        <div className="resource-meta">
          <span>{FORMAT_ICONS[resource.format] ?? "○"} {resource.format}</span>
          <span>{resource.source}</span>
          <span>{resource.duration}</span>
        </div>
        {resource.note && (
          <div className="resource-note">{resource.note}</div>
        )}
      </div>
    </div>
  );
}

export default async function PathDetailPage({ params }: { params: { slug: string } }) {
  const path = getPath(params.slug);
  if (!path) notFound();

  const { userId } = await auth();
  let userHasAccess = path.tier === "free";

  if (userId && !userHasAccess) {
    const purchases = await getUserPurchases(userId);
    const unlockedSlugs = purchases.filter((p) => !p.is_pro).map((p) => p.path_slug!);
    const isPro = purchases.some((p) => p.is_pro);
    userHasAccess = hasAccess(unlockedSlugs, isPro, path);
  }

  const related = relatedPaths(path);
  const previewResources = path.resources.slice(0, 3);
  const lockedCount = Math.max(0, path.count - previewResources.length);

  return (
    <>
      <Nav />
      <main className="page-fade-in" style={{ flex: 1 }}>
        <header className="detail-header">
          <div className="container">
            <div className="detail-eyebrow">
              <Link href="/paths" style={{ color: "var(--ink-3)" }}>← All Paths</Link>
              <span style={{ color: "var(--line-strong)" }}>/</span>
              <span>{path.domains.map((d) => DOMAINS[d].label).join(" × ")}</span>
            </div>
            <h1 className="detail-title">{path.name}</h1>
            <p className="detail-tagline">{path.tagline}</p>
            <div className="detail-meta">
              <div className="tag-row">
                {path.domains.map((d) => <DomainTag key={d} domain={d} />)}
              </div>
              <span>{path.count} resources</span>
              <span>~{path.hours}h</span>
              <span>{path.updated}</span>
              <span className={`badge ${path.tier === "free" ? "badge-free" : "badge-paid"}`}>
                {path.tier === "free" ? "Free" : `₹${path.priceInr?.toLocaleString("en-IN")}`}
              </span>
            </div>
          </div>
        </header>

        <div className="container-narrow" style={{ padding: "56px var(--gutter)" }}>
          {/* Outcomes */}
          <section style={{ marginBottom: 48 }}>
            <div className="section-eyebrow">What you&apos;ll be able to do</div>
            <ul style={{ padding: 0, margin: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
              {path.outcomes.map((o, i) => (
                <li key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 16 }}>
                  <span style={{ color: "var(--accent)", marginTop: 2, flexShrink: 0 }}>→</span>
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Personas */}
          <section style={{ marginBottom: 48 }}>
            <div className="section-eyebrow">Who this is for</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {path.personas.map((p, i) => (
                <div key={i} style={{ display: "flex", gap: 12 }}>
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 10,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      background: "var(--bg-sunken)",
                      padding: "3px 8px",
                      borderRadius: 2,
                      color: "var(--ink-2)",
                      whiteSpace: "nowrap",
                      alignSelf: "flex-start",
                      marginTop: 1,
                    }}
                  >
                    {p.title}
                  </span>
                  <span style={{ fontSize: 14, color: "var(--ink-2)", lineHeight: 1.55 }}>{p.desc}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Resource preview */}
          <section>
            <div className="section-eyebrow">
              Path preview · {path.count} resources
            </div>

            {previewResources.length > 0 ? (
              <>
                {previewResources.map((r, i) => (
                  <ResourcePreviewRow key={r.id} resource={r} index={i} locked={false} />
                ))}
                {!userHasAccess && lockedCount > 0 && (
                  <div
                    style={{
                      position: "relative",
                      overflow: "hidden",
                      borderRadius: 3,
                    }}
                  >
                    {/* Blurred locked resources preview */}
                    <div style={{ filter: "blur(4px)", opacity: 0.5, pointerEvents: "none" }}>
                      {Array.from({ length: Math.min(3, lockedCount) }).map((_, i) => (
                        <div key={i} className="resource-row">
                          <div className="resource-num">{String(i + previewResources.length + 1).padStart(2, "0")}</div>
                          <div className="resource-body">
                            <div className="resource-title" style={{ background: "var(--line)", height: 16, borderRadius: 2, width: "60%" }} />
                            <div className="resource-meta" style={{ marginTop: 8 }}>
                              <span style={{ background: "var(--line)", height: 10, width: 60, display: "inline-block", borderRadius: 2 }} />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "color-mix(in oklch, var(--bg) 70%, transparent)",
                      }}
                    >
                      <div style={{ textAlign: "center" }}>
                        <div style={{ fontSize: 24, marginBottom: 8 }}>⊘</div>
                        <div
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: 11,
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            color: "var(--ink-3)",
                          }}
                        >
                          {lockedCount} more resources locked
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div style={{ padding: "32px 0", color: "var(--ink-3)", fontSize: 14 }}>
                Resources will be available at launch.
              </div>
            )}
          </section>
        </div>

        {/* CTA */}
        {path.tier === "free" ? (
          <div className="unlock-cta">
            <div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink-3)", marginBottom: 4 }}>
                Free path
              </div>
              <div style={{ fontSize: 15, fontWeight: 500 }}>No sign-in required to start</div>
            </div>
            <Link href={`/paths/${path.slug}/learn`} className="btn btn-primary btn-arrow">
              Start learning
            </Link>
          </div>
        ) : userHasAccess ? (
          <div className="unlock-cta">
            <div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink-3)", marginBottom: 4 }}>
                You&apos;ve unlocked this path
              </div>
              <div style={{ fontSize: 15, fontWeight: 500 }}>Resume where you left off</div>
            </div>
            <Link href={`/paths/${path.slug}/learn`} className="btn btn-primary btn-arrow">
              Continue learning
            </Link>
          </div>
        ) : (
          <div className="unlock-cta">
            <div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink-3)", marginBottom: 4 }}>
                One-time unlock
              </div>
              <div style={{ fontSize: 20, fontFamily: "var(--font-display)", letterSpacing: "-0.01em" }}>
                ₹{path.priceInr?.toLocaleString("en-IN")} · Yours forever
              </div>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <RazorpayButton
                pathSlug={path.slug}
                label={`Unlock Path · ₹${path.priceInr?.toLocaleString("en-IN")}`}
                className="btn btn-primary btn-arrow"
              />
              <RazorpayButton
                isPro
                label="Get Pro Lifetime"
                className="btn btn-secondary"
              />
            </div>
          </div>
        )}

        {/* Related paths */}
        {related.length > 0 && (
          <section className="section">
            <div className="container">
              <div className="section-eyebrow">Related paths</div>
              <div className="paths-grid">
                {related.map((p) => (
                  <PathCard key={p.slug} path={p} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
