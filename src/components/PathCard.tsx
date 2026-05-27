import Link from "next/link";
import DomainTag from "./DomainTag";
import type { Path } from "@/types";

interface Props {
  path: Path;
  unlocked?: boolean;
}

export default function PathCard({ path, unlocked }: Props) {
  return (
    <Link href={`/paths/${path.slug}`} className="path-card" style={{ textDecoration: "none" }}>
      <div className="path-card-head">
        <div className="tag-row">
          {path.domains.map((d) => (
            <DomainTag key={d} domain={d} />
          ))}
        </div>
        <span className={`badge ${path.tier === "free" ? "badge-free" : "badge-paid"}`}>
          {unlocked ? "Unlocked" : path.tier === "free" ? "Free" : `₹${path.priceInr?.toLocaleString("en-IN")}`}
        </span>
      </div>

      <div>
        <div className="path-card-title">{path.name}</div>
        <p className="path-card-tagline">{path.tagline}</p>
      </div>

      <div className="path-card-meta">
        <div className="path-card-meta-left">
          <span>{path.count} resources</span>
          <span>~{path.hours}h</span>
          <span>{path.updated}</span>
        </div>
        <span className="path-card-cta">Preview →</span>
      </div>
    </Link>
  );
}
