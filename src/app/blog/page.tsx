import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";

// Placeholder blog posts — replace with CMS or MDX content
const POSTS = [
  {
    slug: "ai-tools-finance-professionals",
    title: "The AI tools finance professionals are actually using in 2026",
    date: "2026-05-15",
    readTime: "8 min",
    domains: ["AI / ML", "Finance"],
    excerpt: "We surveyed 40 practitioners at hedge funds, PE firms, and wealth managers. Here's what's real and what's still a slide deck.",
    relatedPath: "ai-x-finance",
    relatedPathName: "AI × Finance",
  },
  {
    slug: "cloud-architecture-decisions-that-age-well",
    title: "Cloud architecture decisions that actually age well",
    date: "2026-04-28",
    readTime: "11 min",
    domains: ["Cloud", "Architecture"],
    excerpt: "Five design choices that senior engineers wish they'd made earlier. Structured around patterns that hold under 10x growth.",
    relatedPath: "cloud-x-software-architecture",
    relatedPathName: "Cloud × Software Architecture",
  },
];

export default function BlogPage() {
  return (
    <>
      <Nav />
      <main className="page-fade-in" style={{ flex: 1 }}>
        <header className="section" style={{ paddingBottom: 32 }}>
          <div className="container">
            <div className="section-eyebrow">Blog</div>
            <h1 className="section-title" style={{ marginBottom: 0 }}>
              Thinking at the intersections.
            </h1>
          </div>
        </header>

        <div className="container-narrow" style={{ padding: "40px var(--gutter)" }}>
          {POSTS.map((post) => (
            <article
              key={post.slug}
              style={{
                padding: "32px 0",
                borderBottom: "1px solid var(--line)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: 12,
                  marginBottom: 12,
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "var(--ink-mute)",
                  flexWrap: "wrap",
                }}
              >
                <span>{post.date}</span>
                <span>·</span>
                <span>{post.readTime} read</span>
                {post.domains.map((d) => (
                  <span key={d} style={{ color: "var(--ink-3)" }}>· {d}</span>
                ))}
              </div>

              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 28,
                  fontWeight: 400,
                  letterSpacing: "-0.01em",
                  color: "var(--ink)",
                  margin: "0 0 12px",
                }}
              >
                {post.title}
              </h2>

              <p style={{ fontSize: 15, color: "var(--ink-2)", lineHeight: 1.6, margin: "0 0 20px" }}>
                {post.excerpt}
              </p>

              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <Link href={`/blog/${post.slug}`} className="btn btn-ghost btn-sm btn-arrow">
                  Read more
                </Link>
                {post.relatedPath && (
                  <Link
                    href={`/paths/${post.relatedPath}`}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 10,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: "var(--accent)",
                    }}
                  >
                    → {post.relatedPathName}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
