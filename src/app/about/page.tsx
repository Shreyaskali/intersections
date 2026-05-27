import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main className="page-fade-in" style={{ flex: 1 }}>
        <div className="container-narrow" style={{ padding: "64px var(--gutter)" }}>
          <div className="section-eyebrow">About</div>
          <h1 className="display" style={{ fontSize: "clamp(40px, 6vw, 64px)", marginBottom: 32 }}>
            What this is<br />and why it exists.
          </h1>

          <hr className="rule" style={{ marginBottom: 40 }} />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 28,
              fontSize: 17,
              color: "var(--ink-2)",
              lineHeight: 1.7,
              maxWidth: 640,
            }}
          >
            <p>
              Intersections is a curation platform for professionals who need to stay sharp
              at the edges of their domain — where AI meets finance, where cloud meets
              architecture, where leadership meets entrepreneurship.
            </p>
            <p>
              We don&apos;t create content. We curate it. Every path is built by reading
              hundreds of resources and keeping only the ones that actually move the needle —
              then sequencing them so each one builds on the last.
            </p>
            <p style={{ color: "var(--ink)", fontFamily: "var(--font-display)", fontSize: 20, letterSpacing: "-0.01em" }}>
              &ldquo;Built by a practitioner with background in wealth tech and cloud strategy
              at a leading financial institution. No filler. No affiliate padding.&rdquo;
            </p>
            <p>
              Paths are refreshed quarterly. When something better comes along, it replaces
              what&apos;s already there. The goal is always the shortest path to genuine understanding.
            </p>
          </div>

          <hr className="rule" style={{ margin: "48px 0" }} />

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href="/paths" className="btn btn-primary btn-arrow">
              Browse paths
            </Link>
            <a href="mailto:hello@intersections.so" className="btn btn-secondary">
              Get in touch
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
