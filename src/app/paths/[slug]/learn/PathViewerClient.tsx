"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import DomainTag from "@/components/DomainTag";
import type { Path, Resource } from "@/types";

const FORMAT_ICONS: Record<string, string> = {
  YouTube: "▶",
  Video: "▶",
  Article: "◈",
  PDF: "⬡",
  Talk: "◎",
  Course: "◇",
  Book: "◻",
};

/** Extract YouTube video ID from common URL formats */
function extractYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
  ];
  for (const re of patterns) {
    const m = url.match(re);
    if (m) return m[1];
  }
  return null;
}

interface Props {
  path: Path;
  userId: string | null;
  initialCompleted: string[];
  initialCurrentIndex: number;
}

export default function PathViewerClient({
  path,
  userId,
  initialCompleted,
  initialCurrentIndex,
}: Props) {
  const [completed, setCompleted] = useState<Set<string>>(new Set(initialCompleted));
  const [currentIndex, setCurrentIndex] = useState(initialCurrentIndex);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const resources = path.resources;
  const currentResource: Resource | undefined = resources[currentIndex];
  const total = resources.length || path.count;
  const pct = total > 0 ? Math.round((completed.size / total) * 100) : 0;

  const saveProgress = useCallback(
    async (newCompleted: Set<string>, newIndex: number) => {
      if (!userId) return;
      fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pathSlug: path.slug,
          completedResources: Array.from(newCompleted),
          currentIndex: newIndex,
        }),
      }).catch(console.error);
    },
    [userId, path.slug]
  );

  const markComplete = () => {
    if (!currentResource) return;
    const next = new Set(completed);
    next.add(currentResource.id);
    const nextIndex = Math.min(currentIndex + 1, resources.length - 1);
    setCompleted(next);
    setCurrentIndex(nextIndex);
    saveProgress(next, nextIndex);
  };

  const goTo = (index: number) => {
    setCurrentIndex(index);
    setSidebarOpen(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Nav />

      <div className="viewer-layout" style={{ flex: 1 }}>
        {/* Sidebar */}
        <aside className="viewer-sidebar" style={{ display: sidebarOpen ? "block" : undefined }}>
          <div style={{ marginBottom: 24 }}>
            <Link
              href={`/paths/${path.slug}`}
              style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink-3)" }}
            >
              ← Path details
            </Link>
          </div>

          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 18,
              letterSpacing: "-0.01em",
              color: "var(--ink)",
              marginBottom: 16,
            }}
          >
            {path.name}
          </div>

          {/* Progress */}
          <div style={{ marginBottom: 24 }}>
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
              <span>{completed.size} of {total} complete</span>
              <span>{pct}%</span>
            </div>
            <div className="progress-bar-track">
              <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>

          {/* Resource list */}
          <div>
            {resources.map((r, i) => (
              <button
                key={r.id}
                onClick={() => goTo(i)}
                className={`viewer-resource-item ${i === currentIndex ? "active" : ""} ${completed.has(r.id) ? "completed" : ""}`}
                style={{ width: "100%", textAlign: "left", background: "none", border: "none" }}
              >
                <span className="viewer-resource-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="viewer-resource-title">{r.title}</span>
              </button>
            ))}
            {resources.length === 0 && (
              <div style={{ fontSize: 13, color: "var(--ink-mute)", padding: "12px 0" }}>
                Resources coming soon.
              </div>
            )}
          </div>
        </aside>

        {/* Main panel */}
        <main className="viewer-main">
          {!currentResource ? (
            <div style={{ textAlign: "center", padding: "80px 0" }}>
              <div className="display" style={{ fontSize: 32, marginBottom: 12 }}>
                {completed.size === total && total > 0 ? "Path complete." : "Resources coming soon."}
              </div>
              <Link href="/paths" className="btn btn-secondary" style={{ marginTop: 16 }}>
                Browse other paths
              </Link>
            </div>
          ) : (
            <>
              <div className="tag-row" style={{ marginBottom: 20 }}>
                {path.domains.map((d) => (
                  <DomainTag key={d} domain={d} />
                ))}
              </div>

              <h1
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(28px, 4vw, 44px)",
                  fontWeight: 400,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.05,
                  color: "var(--ink)",
                  margin: "0 0 16px",
                }}
              >
                {currentResource.title}
              </h1>

              <div
                style={{
                  display: "flex",
                  gap: 16,
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  color: "var(--ink-mute)",
                  marginBottom: 24,
                }}
              >
                <span>{FORMAT_ICONS[currentResource.format] ?? "○"} {currentResource.format}</span>
                <span>{currentResource.source}</span>
                <span>{currentResource.duration}</span>
              </div>

              {currentResource.note && (
                <div className="editorial-note">
                  {currentResource.note}
                </div>
              )}

              {/* Content area — YouTube embed or external link */}
              {currentResource.format === "YouTube" && currentResource.url ? (
                <div style={{ marginBottom: 32 }}>
                  <div
                    style={{
                      position: "relative",
                      paddingBottom: "56.25%",
                      height: 0,
                      overflow: "hidden",
                      borderRadius: 4,
                      background: "#000",
                    }}
                  >
                    <iframe
                      src={`https://www.youtube.com/embed/${extractYouTubeId(currentResource.url) ?? ""}`}
                      title={currentResource.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        border: "none",
                      }}
                    />
                  </div>
                </div>
              ) : null}

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 40 }}>
                {currentResource.format === "YouTube" ? (
                  /* YouTube: watch on YouTube link (opens new tab) */
                  currentResource.url ? (
                    <a
                      href={currentResource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost btn-sm"
                    >
                      Watch on YouTube ↗
                    </a>
                  ) : null
                ) : currentResource.format === "Book" ? (
                  /* Book: Amazon.in affiliate link */
                  currentResource.url ? (
                    <a
                      href={currentResource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-arrow"
                    >
                      Buy on Amazon.in
                    </a>
                  ) : (
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-mute)" }}>
                      Link coming soon
                    </span>
                  )
                ) : (
                  /* Article / PDF / Talk / Course / Video — open in new tab */
                  currentResource.url ? (
                    <a
                      href={currentResource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-arrow"
                    >
                      Open resource
                    </a>
                  ) : (
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-mute)" }}>
                      Link coming soon
                    </span>
                  )
                )}

                {!completed.has(currentResource.id) ? (
                  <button onClick={markComplete} className="btn btn-secondary">
                    Mark as complete
                  </button>
                ) : (
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      fontFamily: "var(--font-mono)",
                      fontSize: 11,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: "var(--accent)",
                    }}
                  >
                    ✓ Completed
                  </span>
                )}
              </div>

              {/* Next / Prev */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  borderTop: "1px solid var(--line)",
                  paddingTop: 24,
                }}
              >
                <button
                  onClick={() => currentIndex > 0 && goTo(currentIndex - 1)}
                  disabled={currentIndex === 0}
                  className="btn btn-ghost btn-sm"
                  style={{ opacity: currentIndex === 0 ? 0.3 : 1 }}
                >
                  ← Previous
                </button>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "var(--ink-mute)",
                    alignSelf: "center",
                  }}
                >
                  {currentIndex + 1} / {total}
                </span>
                <button
                  onClick={() => currentIndex < resources.length - 1 && goTo(currentIndex + 1)}
                  disabled={currentIndex >= resources.length - 1}
                  className="btn btn-ghost btn-sm"
                  style={{ opacity: currentIndex >= resources.length - 1 ? 0.3 : 1 }}
                >
                  Next →
                </button>
              </div>

              {!userId && (
                <div
                  style={{
                    marginTop: 32,
                    padding: 20,
                    background: "var(--accent-soft)",
                    borderRadius: 3,
                    fontSize: 14,
                    color: "var(--accent-ink)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 16,
                    flexWrap: "wrap",
                  }}
                >
                  <span>Create an account to save your progress.</span>
                  <a href="/sign-up" className="btn btn-sm" style={{ background: "var(--accent)", color: "white" }}>
                    Sign up — it&apos;s free
                  </a>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
