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
  // Domains (left column)
  DOM_AI:    "AI / ML",
  DOM_FIN:   "Finance",
  DOM_CLOUD: "Cloud",
  DOM_ARCH:  "Architecture",
  DOM_LEAD:  "Leadership & Strategy",
  DOM_ENTRE: "Entrepreneurship",
  DOM_WM:    "Wealth Mgmt",
  DOM_SC:    "Supply Chain",

  // Paths (middle column — labels hidden in chart, shown on hover)
  PATH_AI_FIN:      "AI × Finance",
  PATH_AI_INV:      "AI × Investing",
  PATH_AI_ARCH:     "AI × Architecture",
  PATH_AI_LEAD:     "AI × Leadership",
  PATH_AI_WM:       "AI × Wealth Mgmt",
  PATH_AI_SC:       "AI × Supply Chain",
  PATH_ENT_AI:      "Entrepreneurship × AI",
  PATH_FIN_CLOUD:   "Finance × Cloud",
  PATH_FIN_ENTRE:   "Finance × Entrepreneurship",
  PATH_FIN_LEAD:    "Finance × Leadership",
  PATH_CLOUD_ARCH:  "Cloud × Architecture",
  PATH_CLOUD_ENTRE: "Cloud × Entrepreneurship",
  PATH_ARCH_LEAD:   "Architecture × Leadership",
  PATH_LEAD_ENTRE:  "Leadership × Entrepreneurship",
  PATH_WM_ENTRE:    "Entrepreneurship × Wealth Mgmt",
  PATH_SC_ENTRE:    "Supply Chain × Entrepreneurship",
  PATH_SC_LEAD:     "Leadership × Supply Chain",

  // Careers (right column)
  CAR_QUANT:      "Quant AI Analyst",
  CAR_FINTECH:    "FinTech ML Engineer",
  CAR_PM:         "AI Product Manager",
  CAR_ARCH:       "Platform Architect",
  CAR_CTO:        "Tech Co-founder · CTO",
  CAR_VC:         "VC Analyst · Partner",
  CAR_STRAT:      "Strategy · Board Advisor",
  CAR_FOUNDER:    "Founder · CEO",
  CAR_WM_TECH:    "Wealth Tech Advisor",
  CAR_OPS:        "Ops Leader · COO",
  CAR_INVESTOR:   "Individual Investor",
  CAR_FO:         "Family Office Advisor",
  CAR_INDIE:      "Indie Hacker",
  CAR_INDUSTRIAL: "Industrialist",
  CAR_SCDIR:      "Supply Chain Director",
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const SANKEY_DATA = {
  nodes: Object.keys(LABELS).map((id) => ({ id })),
  links: [
    // ── Domain → Path ────────────────────────────────────────────────────────

    // AI feeds into 6 paths
    { source: "DOM_AI",    target: "PATH_AI_FIN",      value: 2 },
    { source: "DOM_AI",    target: "PATH_AI_INV",      value: 2 },
    { source: "DOM_AI",    target: "PATH_AI_ARCH",     value: 2 },
    { source: "DOM_AI",    target: "PATH_AI_LEAD",     value: 2 },
    { source: "DOM_AI",    target: "PATH_AI_WM",       value: 2 },
    { source: "DOM_AI",    target: "PATH_AI_SC",       value: 2 },
    { source: "DOM_AI",    target: "PATH_ENT_AI",      value: 2 },

    // Finance feeds into 5 paths
    { source: "DOM_FIN",   target: "PATH_AI_FIN",      value: 2 },
    { source: "DOM_FIN",   target: "PATH_AI_INV",      value: 2 },
    { source: "DOM_FIN",   target: "PATH_FIN_CLOUD",   value: 2 },
    { source: "DOM_FIN",   target: "PATH_FIN_ENTRE",   value: 2 },
    { source: "DOM_FIN",   target: "PATH_FIN_LEAD",    value: 2 },

    // Cloud feeds into 3 paths
    { source: "DOM_CLOUD", target: "PATH_FIN_CLOUD",   value: 2 },
    { source: "DOM_CLOUD", target: "PATH_CLOUD_ARCH",  value: 2 },
    { source: "DOM_CLOUD", target: "PATH_CLOUD_ENTRE", value: 2 },

    // Architecture feeds into 3 paths
    { source: "DOM_ARCH",  target: "PATH_AI_ARCH",     value: 2 },
    { source: "DOM_ARCH",  target: "PATH_CLOUD_ARCH",  value: 2 },
    { source: "DOM_ARCH",  target: "PATH_ARCH_LEAD",   value: 2 },

    // Leadership feeds into 4 paths
    { source: "DOM_LEAD",  target: "PATH_AI_LEAD",     value: 2 },
    { source: "DOM_LEAD",  target: "PATH_FIN_LEAD",    value: 2 },
    { source: "DOM_LEAD",  target: "PATH_ARCH_LEAD",   value: 2 },
    { source: "DOM_LEAD",  target: "PATH_LEAD_ENTRE",  value: 2 },
    { source: "DOM_LEAD",  target: "PATH_SC_LEAD",     value: 2 },

    // Entrepreneurship feeds into 5 paths
    { source: "DOM_ENTRE", target: "PATH_ENT_AI",      value: 2 },
    { source: "DOM_ENTRE", target: "PATH_FIN_ENTRE",   value: 2 },
    { source: "DOM_ENTRE", target: "PATH_LEAD_ENTRE",  value: 2 },
    { source: "DOM_ENTRE", target: "PATH_CLOUD_ENTRE", value: 2 },
    { source: "DOM_ENTRE", target: "PATH_WM_ENTRE",    value: 2 },
    { source: "DOM_ENTRE", target: "PATH_SC_ENTRE",    value: 2 },

    // Wealth Mgmt feeds into 3 paths
    { source: "DOM_WM",    target: "PATH_AI_WM",       value: 2 },
    { source: "DOM_WM",    target: "PATH_WM_ENTRE",    value: 2 },

    // Supply Chain feeds into 3 paths
    { source: "DOM_SC",    target: "PATH_AI_SC",       value: 2 },
    { source: "DOM_SC",    target: "PATH_SC_ENTRE",    value: 2 },
    { source: "DOM_SC",    target: "PATH_SC_LEAD",     value: 2 },

    // ── Path → Career ────────────────────────────────────────────────────────

    // AI × Finance → quant analyst, fintech engineer
    { source: "PATH_AI_FIN",      target: "CAR_QUANT",      value: 3 },
    { source: "PATH_AI_FIN",      target: "CAR_FINTECH",    value: 2 },

    // AI × Investing → individual investor, quant analyst
    { source: "PATH_AI_INV",      target: "CAR_INVESTOR",   value: 3 },
    { source: "PATH_AI_INV",      target: "CAR_QUANT",      value: 2 },

    // AI × Architecture → fintech engineer, platform architect, CTO
    { source: "PATH_AI_ARCH",     target: "CAR_FINTECH",    value: 2 },
    { source: "PATH_AI_ARCH",     target: "CAR_ARCH",       value: 2 },
    { source: "PATH_AI_ARCH",     target: "CAR_CTO",        value: 2 },

    // AI × Leadership → strategy/board advisor, AI product manager
    { source: "PATH_AI_LEAD",     target: "CAR_STRAT",      value: 3 },
    { source: "PATH_AI_LEAD",     target: "CAR_PM",         value: 2 },

    // AI × Wealth Mgmt → wealth tech advisor, family office, individual investor
    { source: "PATH_AI_WM",       target: "CAR_WM_TECH",    value: 3 },
    { source: "PATH_AI_WM",       target: "CAR_FO",         value: 2 },
    { source: "PATH_AI_WM",       target: "CAR_INVESTOR",   value: 1 },

    // AI × Supply Chain → ops leader, supply chain director
    { source: "PATH_AI_SC",       target: "CAR_OPS",        value: 2 },
    { source: "PATH_AI_SC",       target: "CAR_SCDIR",      value: 2 },

    // Entrepreneurship × AI → indie hacker, AI PM, founder
    { source: "PATH_ENT_AI",      target: "CAR_INDIE",      value: 3 },
    { source: "PATH_ENT_AI",      target: "CAR_PM",         value: 2 },
    { source: "PATH_ENT_AI",      target: "CAR_FOUNDER",    value: 2 },

    // Finance × Cloud → fintech engineer, CTO
    { source: "PATH_FIN_CLOUD",   target: "CAR_FINTECH",    value: 3 },
    { source: "PATH_FIN_CLOUD",   target: "CAR_CTO",        value: 1 },

    // Finance × Entrepreneurship → VC, founder
    { source: "PATH_FIN_ENTRE",   target: "CAR_VC",         value: 3 },
    { source: "PATH_FIN_ENTRE",   target: "CAR_FOUNDER",    value: 2 },

    // Finance × Leadership → strategy/board advisor, VC, family office
    { source: "PATH_FIN_LEAD",    target: "CAR_STRAT",      value: 3 },
    { source: "PATH_FIN_LEAD",    target: "CAR_VC",         value: 2 },
    { source: "PATH_FIN_LEAD",    target: "CAR_FO",         value: 2 },

    // Cloud × Architecture → platform architect, CTO
    { source: "PATH_CLOUD_ARCH",  target: "CAR_ARCH",       value: 3 },
    { source: "PATH_CLOUD_ARCH",  target: "CAR_CTO",        value: 2 },

    // Cloud × Entrepreneurship → indie hacker, CTO
    { source: "PATH_CLOUD_ENTRE", target: "CAR_INDIE",      value: 3 },
    { source: "PATH_CLOUD_ENTRE", target: "CAR_CTO",        value: 2 },

    // Architecture × Leadership → CTO, strategy advisor
    { source: "PATH_ARCH_LEAD",   target: "CAR_CTO",        value: 2 },
    { source: "PATH_ARCH_LEAD",   target: "CAR_STRAT",      value: 2 },

    // Leadership × Entrepreneurship → founder, strategy advisor
    { source: "PATH_LEAD_ENTRE",  target: "CAR_FOUNDER",    value: 3 },
    { source: "PATH_LEAD_ENTRE",  target: "CAR_STRAT",      value: 2 },

    // Entrepreneurship × Wealth Mgmt → family office advisor, individual investor
    { source: "PATH_WM_ENTRE",    target: "CAR_FO",         value: 3 },
    { source: "PATH_WM_ENTRE",    target: "CAR_INVESTOR",   value: 2 },

    // Supply Chain × Entrepreneurship → industrialist, indie hacker (D2C angle)
    { source: "PATH_SC_ENTRE",    target: "CAR_INDUSTRIAL", value: 3 },
    { source: "PATH_SC_ENTRE",    target: "CAR_FOUNDER",    value: 2 },
    { source: "PATH_SC_ENTRE",    target: "CAR_INDIE",      value: 1 },

    // Leadership × Supply Chain → supply chain director, ops leader
    { source: "PATH_SC_LEAD",     target: "CAR_SCDIR",      value: 3 },
    { source: "PATH_SC_LEAD",     target: "CAR_OPS",        value: 2 },
  ],
};

// ─── Axis labels ─────────────────────────────────────────────────────────────
const AXIS_LABELS = ["Starting domain", "Learning path", "Where you land"];

export default function PathSankeyChart() {
  return (
    <div style={{ position: "relative" }}>
      {/* Column labels */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          paddingLeft: 172,
          paddingRight: 172,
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
      <div style={{ height: 740 }}>
        <ResponsiveSankey
          data={SANKEY_DATA}
          margin={{ top: 8, right: 176, bottom: 8, left: 176 }}
          align="justify"
          colors={(node) => nodeColor(String(node.id))}
          nodeOpacity={1}
          nodeThickness={12}
          nodeInnerPadding={3}
          nodeSpacing={8}
          nodeBorderWidth={0}
          linkOpacity={0.22}
          linkHoverOpacity={0.6}
          linkContract={1}
          enableLinkGradient
          label={(node) => {
            const id = String(node.id);
            if (id.startsWith("PATH_")) return "";
            return LABELS[id] ?? id;
          }}
          labelPosition="outside"
          labelOrientation="horizontal"
          labelPadding={12}
          labelTextColor={(node) => {
            const id = String(node.id);
            if (id.startsWith("DOM_")) return DOMAIN_COLORS[id] ?? "#64748b";
            if (id.startsWith("CAR_")) return "#1e293b";
            return "transparent";
          }}
          theme={{
            labels: {
              text: {
                fontFamily: "var(--font-sans, Inter, sans-serif)",
                fontSize: 11,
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
          nodeTooltip={({ node }) => {
            const id = String(node.id);
            const kind = id.startsWith("DOM_")
              ? "Domain"
              : id.startsWith("PATH_")
              ? "Learning path"
              : "Career outcome";
            return (
              <div style={{ padding: "4px 0" }}>
                <strong style={{ display: "block", marginBottom: 2 }}>
                  {LABELS[id] ?? id}
                </strong>
                <span style={{ opacity: 0.65, fontSize: 11 }}>{kind}</span>
              </div>
            );
          }}
          linkTooltip={({ link }) => (
            <div style={{ padding: "4px 0" }}>
              {LABELS[String((link.source as { id: string }).id)] ?? ""}
              {" → "}
              {LABELS[String((link.target as { id: string }).id)] ?? ""}
            </div>
          )}
        />
      </div>
    </div>
  );
}
