"use client";

import { ResponsiveSankey } from "@nivo/sankey";

// ─── Colour palette ──────────────────────────────────────────────────────────
const DOMAIN_COLORS: Record<string, string> = {
  DOM_AI:    "#2550c9",
  DOM_FIN:   "#1a7840",
  DOM_CLOUD: "#1a5fa8",
  DOM_ARCH:  "#9a4b18",
  DOM_LEAD:  "#7a20a8",
  DOM_ENTRE: "#7a5f00",
  DOM_WM:    "#0f706a",
  DOM_SC:    "#b82020",
};
const PATH_COLOR   = "#c8cdd6";
const CAREER_COLOR = "#1e293b";

function nodeColor(id: string): string {
  if (id.startsWith("DOM_"))  return DOMAIN_COLORS[id] ?? "#64748b";
  if (id.startsWith("PATH_")) return PATH_COLOR;
  return CAREER_COLOR;
}

// ─── Labels ──────────────────────────────────────────────────────────────────
const LABELS: Record<string, string> = {
  // Domains
  DOM_AI:    "AI / ML",
  DOM_FIN:   "Finance",
  DOM_CLOUD: "Cloud",
  DOM_ARCH:  "Architecture",
  DOM_LEAD:  "Leadership & Strategy",
  DOM_ENTRE: "Entrepreneurship",
  DOM_WM:    "Wealth Mgmt",
  DOM_SC:    "Supply Chain",
  // Paths (shown on hover only — kept short for label clarity)
  PATH_AI_FIN:     "AI × Finance",
  PATH_AI_ARCH:    "AI × Architecture",
  PATH_ENT_AI:     "Entrepreneurship × AI",
  PATH_FIN_CLOUD:  "Finance × Cloud",
  PATH_CLOUD_ARCH: "Cloud × Architecture",
  PATH_FIN_ENTRE:  "Finance × Entrepreneurship",
  PATH_FIN_LEAD:   "Finance × Leadership",
  PATH_ARCH_LEAD:  "Architecture × Leadership",
  PATH_LEAD_ENTRE: "Leadership × Entrepreneurship",
  PATH_AI_LEAD:    "AI × Leadership",
  PATH_AI_WM:      "AI × Wealth Mgmt",
  PATH_AI_SC:      "AI × Supply Chain",
  // Careers
  CAR_QUANT:   "Quant AI Analyst",
  CAR_FINTECH: "FinTech ML Engineer",
  CAR_PM:      "AI Product Manager",
  CAR_ARCH:    "Platform Architect",
  CAR_CTO:     "Tech Co-founder · CTO",
  CAR_VC:      "VC Analyst · Partner",
  CAR_STRAT:   "Strategy · Board Advisor",
  CAR_FOUNDER: "Founder · CEO",
  CAR_WM:      "Wealth Tech Advisor",
  CAR_OPS:     "Ops Leader · COO",
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const SANKEY_DATA = {
  nodes: Object.keys(LABELS).map((id) => ({ id })),
  links: [
    // Domain → Path
    { source: "DOM_AI",    target: "PATH_AI_FIN",     value: 2 },
    { source: "DOM_FIN",   target: "PATH_AI_FIN",     value: 2 },
    { source: "DOM_AI",    target: "PATH_AI_ARCH",    value: 2 },
    { source: "DOM_ARCH",  target: "PATH_AI_ARCH",    value: 2 },
    { source: "DOM_AI",    target: "PATH_ENT_AI",     value: 2 },
    { source: "DOM_ENTRE", target: "PATH_ENT_AI",     value: 2 },
    { source: "DOM_FIN",   target: "PATH_FIN_CLOUD",  value: 2 },
    { source: "DOM_CLOUD", target: "PATH_FIN_CLOUD",  value: 2 },
    { source: "DOM_CLOUD", target: "PATH_CLOUD_ARCH", value: 2 },
    { source: "DOM_ARCH",  target: "PATH_CLOUD_ARCH", value: 2 },
    { source: "DOM_FIN",   target: "PATH_FIN_ENTRE",  value: 2 },
    { source: "DOM_ENTRE", target: "PATH_FIN_ENTRE",  value: 2 },
    { source: "DOM_FIN",   target: "PATH_FIN_LEAD",   value: 2 },
    { source: "DOM_LEAD",  target: "PATH_FIN_LEAD",   value: 2 },
    { source: "DOM_ARCH",  target: "PATH_ARCH_LEAD",  value: 2 },
    { source: "DOM_LEAD",  target: "PATH_ARCH_LEAD",  value: 2 },
    { source: "DOM_LEAD",  target: "PATH_LEAD_ENTRE", value: 2 },
    { source: "DOM_ENTRE", target: "PATH_LEAD_ENTRE", value: 2 },
    { source: "DOM_AI",    target: "PATH_AI_LEAD",    value: 2 },
    { source: "DOM_LEAD",  target: "PATH_AI_LEAD",    value: 2 },
    { source: "DOM_AI",    target: "PATH_AI_WM",      value: 2 },
    { source: "DOM_WM",    target: "PATH_AI_WM",      value: 2 },
    { source: "DOM_AI",    target: "PATH_AI_SC",      value: 2 },
    { source: "DOM_SC",    target: "PATH_AI_SC",      value: 2 },
    // Path → Career
    { source: "PATH_AI_FIN",     target: "CAR_QUANT",   value: 3 },
    { source: "PATH_AI_FIN",     target: "CAR_FINTECH",  value: 2 },
    { source: "PATH_AI_ARCH",    target: "CAR_FINTECH",  value: 2 },
    { source: "PATH_AI_ARCH",    target: "CAR_CTO",      value: 2 },
    { source: "PATH_ENT_AI",     target: "CAR_PM",       value: 3 },
    { source: "PATH_ENT_AI",     target: "CAR_FOUNDER",  value: 2 },
    { source: "PATH_FIN_CLOUD",  target: "CAR_FINTECH",  value: 2 },
    { source: "PATH_FIN_CLOUD",  target: "CAR_CTO",      value: 1 },
    { source: "PATH_CLOUD_ARCH", target: "CAR_ARCH",     value: 3 },
    { source: "PATH_CLOUD_ARCH", target: "CAR_CTO",      value: 2 },
    { source: "PATH_FIN_ENTRE",  target: "CAR_VC",       value: 2 },
    { source: "PATH_FIN_ENTRE",  target: "CAR_FOUNDER",  value: 2 },
    { source: "PATH_FIN_LEAD",   target: "CAR_STRAT",    value: 3 },
    { source: "PATH_FIN_LEAD",   target: "CAR_VC",       value: 1 },
    { source: "PATH_ARCH_LEAD",  target: "CAR_CTO",      value: 2 },
    { source: "PATH_ARCH_LEAD",  target: "CAR_STRAT",    value: 2 },
    { source: "PATH_LEAD_ENTRE", target: "CAR_FOUNDER",  value: 3 },
    { source: "PATH_LEAD_ENTRE", target: "CAR_STRAT",    value: 2 },
    { source: "PATH_AI_LEAD",    target: "CAR_STRAT",    value: 2 },
    { source: "PATH_AI_LEAD",    target: "CAR_PM",       value: 2 },
    { source: "PATH_AI_WM",      target: "CAR_WM",       value: 3 },
    { source: "PATH_AI_WM",      target: "CAR_PM",       value: 1 },
    { source: "PATH_AI_SC",      target: "CAR_OPS",      value: 2 },
    { source: "PATH_AI_SC",      target: "CAR_CTO",      value: 1 },
  ],
};

// ─── Axis labels (rendered as HTML overlay) ───────────────────────────────────
const AXIS_LABELS = ["Starting domain", "Learning path", "Where you land"];

export default function PathSankeyChart() {
  return (
    <div style={{ position: "relative" }}>
      {/* Column labels */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          paddingLeft: 160,
          paddingRight: 160,
          marginBottom: 12,
        }}
      >
        {AXIS_LABELS.map((label) => (
          <div
            key={label}
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--ink-mute)",
              textAlign: "center",
            }}
          >
            {label}
          </div>
        ))}
      </div>

      {/* Chart */}
      <div style={{ height: 580 }}>
        <ResponsiveSankey
          data={SANKEY_DATA}
          margin={{ top: 8, right: 164, bottom: 8, left: 164 }}
          align="justify"
          colors={(node) => nodeColor(String(node.id))}
          nodeOpacity={1}
          nodeThickness={14}
          nodeInnerPadding={3}
          nodeSpacing={10}
          nodeBorderWidth={0}
          linkOpacity={0.25}
          linkHoverOpacity={0.55}
          linkContract={1}
          enableLinkGradient
          label={(node) => {
            const id = String(node.id);
            // Hide path node labels — they appear in the tooltip
            if (id.startsWith("PATH_")) return "";
            return LABELS[id] ?? id;
          }}
          labelPosition="outside"
          labelOrientation="horizontal"
          labelPadding={12}
          labelTextColor={(node) => {
            const id = String(node.id);
            if (id.startsWith("DOM_"))  return DOMAIN_COLORS[id] ?? "#64748b";
            if (id.startsWith("CAR_"))  return "#1e293b";
            return "transparent";
          }}
          theme={{
            labels: {
              text: {
                fontFamily: "var(--font-sans, Inter, sans-serif)",
                fontSize: 12,
                fontWeight: 500,
              },
            },
            tooltip: {
              container: {
                background: "#1e293b",
                color: "#f1f5f9",
                fontFamily: "var(--font-sans, Inter, sans-serif)",
                fontSize: 12,
                borderRadius: 4,
                padding: "8px 12px",
                boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
              },
            },
          }}
          nodeTooltip={({ node }) => (
            <div style={{ padding: "4px 0" }}>
              <strong style={{ display: "block", marginBottom: 2 }}>
                {LABELS[String(node.id)] ?? String(node.id)}
              </strong>
              <span style={{ opacity: 0.7, fontSize: 11 }}>
                {String(node.id).startsWith("DOM_")
                  ? "Domain"
                  : String(node.id).startsWith("PATH_")
                  ? "Learning path"
                  : "Career outcome"}
              </span>
            </div>
          )}
          linkTooltip={({ link }) => (
            <div style={{ padding: "4px 0" }}>
              <span>
                {LABELS[String((link.source as { id: string }).id)] ?? ""}
                {" → "}
                {LABELS[String((link.target as { id: string }).id)] ?? ""}
              </span>
            </div>
          )}
        />
      </div>
    </div>
  );
}
