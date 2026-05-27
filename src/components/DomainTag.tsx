import { DOMAINS } from "@/lib/data";
import type { DomainKey } from "@/types";

export default function DomainTag({ domain }: { domain: DomainKey }) {
  const d = DOMAINS[domain];
  return <span className={`tag ${d.cls}`}>{d.label}</span>;
}
