"use client";

import dynamic from "next/dynamic";

const PathSankeyChart = dynamic(() => import("./PathSankeyChart"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        height: 620,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
        color: "var(--ink-mute)",
      }}
    >
      Loading diagram…
    </div>
  ),
});

export default function PathSankey() {
  return <PathSankeyChart />;
}
