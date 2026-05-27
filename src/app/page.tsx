import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PathCard from "@/components/PathCard";
import RazorpayButton from "@/components/RazorpayButton";
import ScrollToFree from "@/components/ScrollToFree";
import PathSankey from "@/components/PathSankey";
import { PATHS, PRO_FOUNDER_PRICE_INR } from "@/lib/data";

const FEATURED = PATHS.slice(0, 8);
const FREE_PATHS = PATHS.filter((p) => p.tier === "free");

const FOUNDER_SPOTS = 73;
const FOUNDER_TOTAL = 100;
const FOUNDER_PCT = ((FOUNDER_TOTAL - FOUNDER_SPOTS) / FOUNDER_TOTAL) * 100;

export default function HomePage() {
  return (
    <>
      <Nav />
      <main className="page-fade-in" style={{ flex: 1 }}>

        {/* ── Hero ─────────────────────────────────────────── */}
        <section className="hero">
          <div className="hero-grid" />
          <div className="container" style={{ position: "relative" }}>
            <div className="hero-eyebrow">A curation platform · est. 2026</div>
            <h1 className="hero-title">
              Learn at the <em>intersections.</em>
            </h1>
            <p className="hero-sub">
              Someone smart pre-read the internet and kept only what matters — in the right order.
              Sequenced learning paths at the seams of AI, Finance, Cloud, Architecture, Leadership,
              and Entrepreneurship.
            </p>
            <div className="hero-ctas">
              <Link href="/paths" className="btn btn-primary btn-lg btn-arrow">Browse Paths</Link>
              <ScrollToFree />
            </div>
          </div>
        </section>

        {/* ── How it works ─────────────────────────────────── */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">01 — How it works</div>
                <h2 className="section-title">Curated, sequenced, yours forever.</h2>
              </div>
              <p className="section-sub">
                The platform creates nothing. It selects, orders, and annotates.
                The work has already been done by people smarter than us — our job
                is to keep only the parts that move the needle.
              </p>
            </div>
            <div className="howitworks">
              <div className="howitworks-step">
                <div className="howitworks-num">01</div>
                <div className="howitworks-title">Curate.</div>
                <div className="howitworks-desc">
                  Every resource is read, watched, or worked through. Then ninety percent is discarded.
                </div>
              </div>
              <div className="howitworks-step">
                <div className="howitworks-num">02</div>
                <div className="howitworks-title">Sequence.</div>
                <div className="howitworks-desc">
                  The order matters more than the list. Paths are built so resource <em>n+1</em> earns its place after <em>n</em>.
                </div>
              </div>
              <div className="howitworks-step">
                <div className="howitworks-num">03</div>
                <div className="howitworks-title">Unlock once.</div>
                <div className="howitworks-desc">
                  Buy a path, learn at your pace. No subscriptions. No expiry. New resources added quarterly.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── What it unlocks ──────────────────────────────── */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">02 — What it unlocks</div>
                <h2 className="section-title">A path isn&apos;t a course.<br />It&apos;s a shift.</h2>
              </div>
              <p className="section-sub">
                The people who shape industries don&apos;t master one domain.
                They operate at the seam of two. Here&apos;s what that looks like in practice.
              </p>
            </div>

            <div className="unlocks">
              <div className="unlock-item">
                <div className="unlock-num">01</div>
                <div className="unlock-title">A career that <em>doesn&apos;t exist yet.</em></div>
                <div className="unlock-desc">
                  The most valuable professionals don&apos;t fit a job description — they sit at the seam of two disciplines and become the only person who can translate between them.
                </div>
              </div>

              <div className="unlock-item">
                <div className="unlock-num">02</div>
                <div className="unlock-title">No more nodding <em>in the meeting.</em></div>
                <div className="unlock-desc">
                  Stop delegating fluency to the specialists in the room. Read the room. Contribute to it. Ask the question that everyone else was too intimidated to ask.
                </div>
              </div>

              <div className="unlock-item">
                <div className="unlock-num">03</div>
                <div className="unlock-title">A <em>rare combination</em> of skills.</div>
                <div className="unlock-desc">
                  Deep in one domain is common. Fluent in two is rare. The intersection is where leverage lives — and where the market hasn&apos;t priced you yet.
                </div>
              </div>

              <div className="unlock-item">
                <div className="unlock-num">04</div>
                <div className="unlock-title">The startup idea <em>you&apos;re circling.</em></div>
                <div className="unlock-desc">
                  Good ideas live at the crossroads of two disciplines most people keep separate. The gap between AI and supply chain, between finance and architecture — that gap is a business.
                </div>
              </div>

              <div className="unlock-item">
                <div className="unlock-num">05</div>
                <div className="unlock-title">A sharper <em>lens on your business.</em></div>
                <div className="unlock-desc">
                  The blind spot costing your company is usually a domain problem, not an execution one. The ops leader who understands finance. The engineer who understands risk.
                </div>
              </div>

              <div className="unlock-item">
                <div className="unlock-num">06</div>
                <div className="unlock-title">The <em>next question.</em></div>
                <div className="unlock-desc">
                  The best thing a path does isn&apos;t answer — it makes you more curious than when you started. Every resource is chosen to open a door, not close one.
                </div>
              </div>

              <div className="unlock-item">
                <div className="unlock-num">07</div>
                <div className="unlock-title">Something <em>to build.</em></div>
                <div className="unlock-desc">
                  The tools, the vocabulary, the mental models — in the right order. Everything you need to move from thinking about a problem to shipping a first version of the answer.
                </div>
              </div>

              <div className="unlock-item">
                <div className="unlock-num">08</div>
                <div className="unlock-title">The ability to <em>see around corners.</em></div>
                <div className="unlock-desc">
                  When you hold two domains at once, you start to see where they&apos;re converging before the market does. Most early opportunities look obvious in hindsight. They weren&apos;t.
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Sankey: domains → paths → careers ───────────── */}
        <section className="sankey-section">
          <div className="container" style={{ padding: "64px var(--gutter)" }}>
            <div className="section-header" style={{ marginBottom: 40 }}>
              <div>
                <div className="section-eyebrow">03 — Where paths lead</div>
                <h2 className="section-title" style={{ marginBottom: 0 }}>
                  From domain to destiny.
                </h2>
              </div>
              <p className="section-sub">
                Every path sits at the intersection of two domains.
                Follow the flows to see which combinations unlock which careers —
                hover any node or link to explore.
              </p>
            </div>

            {/* Desktop: Sankey */}
            <div className="sankey-wrap">
              <PathSankey />
            </div>

            {/* Mobile: fallback grid */}
            <div className="sankey-mobile-fallback">
              {[
                { domain: "AI / ML + Finance", career: "Quant AI Analyst" },
                { domain: "AI / ML + Investing", career: "Individual Investor" },
                { domain: "Entrepreneurship + AI", career: "Indie Hacker" },
                { domain: "Cloud + Entrepreneurship", career: "Tech Co-founder · CTO" },
                { domain: "Finance + Entrepreneurship", career: "VC Analyst · Partner" },
                { domain: "Leadership + Entrepreneurship", career: "Founder · CEO" },
                { domain: "Finance + Leadership", career: "Family Office Advisor" },
                { domain: "Supply Chain + Entrepreneurship", career: "Industrialist" },
                { domain: "Leadership + Supply Chain", career: "Supply Chain Director" },
                { domain: "AI + Wealth Mgmt", career: "Wealth Tech Advisor" },
                { domain: "Cloud + Architecture", career: "Platform Architect" },
                { domain: "Finance + Leadership", career: "Strategy · Board Advisor" },
              ].map(({ domain, career }) => (
                <div key={career} className="sankey-mobile-card">
                  <div className="sankey-mobile-domain">{domain}</div>
                  <div className="sankey-mobile-career">{career}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Featured Paths ───────────────────────────────── */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">04 — Currently live</div>
                <h2 className="section-title">
                  <span style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(80px, 12vw, 160px)",
                    fontWeight: 400,
                    letterSpacing: "-0.04em",
                    lineHeight: 0.9,
                    color: "var(--accent)",
                    display: "block",
                    marginBottom: 8,
                  }}>24</span>
                  paths at the seams that matter.
                </h2>
              </div>
              <p className="section-sub">
                New paths launch each quarter. Pro Lifetime members get every future path, included.
              </p>
            </div>
            <div className="path-grid">
              {FEATURED.map((p) => (
                <PathCard key={p.slug} path={p} />
              ))}
            </div>
            <div style={{ marginTop: 32, textAlign: "center" }}>
              <Link href="/paths" className="btn btn-secondary btn-arrow">See all paths</Link>
            </div>
          </div>
        </section>

        {/* ── Free Paths callout (dark) ─────────────────────── */}
        <section className="free-callout" id="free-section">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="section-eyebrow">05 — Free</div>
                <h2 className="section-title">Start without paying.</h2>
              </div>
              <p className="section-sub">
                Three paths are fully free. No signup required to browse, no credit card to begin.
              </p>
            </div>
            <div className="free-list">
              {FREE_PATHS.map((p) => (
                <Link key={p.slug} href={`/paths/${p.slug}`} className="free-list-item">
                  <div>
                    <div className="free-list-title">{p.name}</div>
                    <div style={{ marginTop: 8, fontSize: 14, color: "var(--ink-faint)", maxWidth: "44ch" }}>
                      {p.tagline}
                    </div>
                  </div>
                  <div className="free-list-meta">
                    <span>{p.count} resources</span>
                    <span>~{p.hours}h</span>
                    <span style={{ color: "var(--bg)" }}>→</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── Founder pricing ──────────────────────────────── */}
        <section className="section">
          <div className="container">
            <div className="founder-banner">
              <div className="founder-banner-left">
                <div className="section-eyebrow">06 — Pro lifetime · Founder pricing</div>
                <h2 className="founder-banner-title">
                  Every path, including the ones we haven&apos;t written yet.
                </h2>
                <ul className="founder-bullets">
                  <li>Every current path unlocked</li>
                  <li>Every future path included, forever</li>
                  <li>Quarterly refresh notes — what changed and why</li>
                  <li>One-time payment. No subscription.</li>
                </ul>
                <div style={{ marginTop: 8 }}>
                  <div className="founder-spots">
                    <span className="founder-spots-num">{FOUNDER_SPOTS}</span>
                    <span>spots remaining at founder pricing · {FOUNDER_TOTAL - FOUNDER_SPOTS} claimed</span>
                  </div>
                  <div
                    className="founder-progress"
                    style={{ "--pct": `${FOUNDER_PCT}%` } as React.CSSProperties}
                  />
                </div>
              </div>
              <div className="founder-price">
                <div className="founder-price-once">One-time, lifetime access</div>
                <div className="founder-price-amount">
                  <span className="founder-price-currency">₹</span>
                  {PRO_FOUNDER_PRICE_INR.toLocaleString("en-IN")}
                </div>
                <div className="founder-price-strike">
                  Founder pricing · then{" "}
                  <s>₹{(14900).toLocaleString("en-IN")}</s> permanently
                </div>
                <div style={{ marginTop: 16, width: "100%" }}>
                  <RazorpayButton
                    isPro
                    label="Get Pro Lifetime →"
                    className="btn btn-primary btn-lg"
                    style={{ width: "100%", justifyContent: "center" }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Trust / Munger quote ─────────────────────────── */}
        <section className="trust">
          <div className="container">
            <div className="trust-layout">
              <div className="trust-meta">
                <div className="trust-meta-eyebrow">A note on method</div>
                <div className="trust-meta-row">
                  <span className="trust-meta-k">Subject</span>
                  <span className="trust-meta-v">Charles T. Munger</span>
                </div>
                <div className="trust-meta-row">
                  <span className="trust-meta-k">Years</span>
                  <span className="trust-meta-v">1924&thinsp;&mdash;&thinsp;2023</span>
                </div>
                <div className="trust-meta-row">
                  <span className="trust-meta-k">Source</span>
                  <span className="trust-meta-v">USC Law commencement, 2007</span>
                </div>
                <div className="trust-meta-row">
                  <span className="trust-meta-k">Theme</span>
                  <span className="trust-meta-v">Compounding · Attention</span>
                </div>
                <p className="trust-meta-body">
                  The platform is built on a single conviction: the compounding curve
                  that makes great investors is the same curve that makes great
                  operators. The only inputs are taste and time.
                </p>
              </div>

              <div className="trust-quote-wrap">
                <span className="trust-glyph" aria-hidden>&ldquo;</span>
                <p className="trust-quote">
                  Spend each day trying to be <em>a little wiser</em> than you were
                  when you woke up.
                  <br /><br />
                  Day by day, and at the end of the day &mdash;
                  if you live long enough &mdash; most people get what they deserve.
                </p>
                <div className="trust-sig">
                  <div className="trust-sig-line" />
                  <div className="trust-sig-name">Charlie&nbsp;Munger</div>
                  <div className="trust-sig-role">Vice Chairman, Berkshire Hathaway</div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
