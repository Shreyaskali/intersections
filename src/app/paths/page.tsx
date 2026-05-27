"use client";

import { useState } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PathCard from "@/components/PathCard";
import { PATHS, DOMAINS } from "@/lib/data";
import type { DomainKey } from "@/types";

type DomainFilter = "all" | DomainKey;
type TierFilter = "all" | "free" | "paid";

export default function PathsPage() {
  const [domain, setDomain] = useState<DomainFilter>("all");
  const [tier, setTier] = useState<TierFilter>("all");

  const filtered = PATHS.filter((p) => {
    const domainMatch = domain === "all" || p.domains.includes(domain);
    const tierMatch = tier === "all" || p.tier === tier;
    return domainMatch && tierMatch;
  });

  return (
    <>
      <Nav />
      <main className="page-fade-in" style={{ flex: 1 }}>
        <header className="section" style={{ paddingBottom: 32 }}>
          <div className="container">
            <div className="section-eyebrow">Learning paths</div>
            <h1 className="section-title" style={{ marginBottom: 0 }}>
              Curated resources at the<br />intersections that matter.
            </h1>
          </div>
        </header>

        {/* Filter bar */}
        <div className="filter-bar">
          <div className="container">
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "center" }}>
              <div className="filter-chips">
                <button
                  className={`filter-chip ${domain === "all" ? "active" : ""}`}
                  onClick={() => setDomain("all")}
                >
                  All domains
                </button>
                {(Object.keys(DOMAINS) as DomainKey[]).map((key) => (
                  <button
                    key={key}
                    className={`filter-chip ${domain === key ? "active" : ""}`}
                    onClick={() => setDomain(key)}
                  >
                    {DOMAINS[key].label}
                  </button>
                ))}
              </div>
              <div style={{ width: 1, height: 24, background: "var(--line)", flexShrink: 0 }} />
              <div className="filter-chips">
                {(["all", "free", "paid"] as const).map((t) => (
                  <button
                    key={t}
                    className={`filter-chip ${tier === t ? "active" : ""}`}
                    onClick={() => setTier(t)}
                  >
                    {t === "all" ? "All" : t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="container" style={{ padding: "40px var(--gutter)" }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 0", color: "var(--ink-3)" }}>
              No paths match this filter yet.
            </div>
          ) : (
            <div className="paths-grid">
              {filtered.map((p) => (
                <PathCard key={p.slug} path={p} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
