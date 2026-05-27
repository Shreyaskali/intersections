import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-row">
          <div className="footer-brand">Intersections.</div>
          <div className="footer-links">
            <Link href="/paths">Paths</Link>
            <Link href="/about">About</Link>
            <Link href="/account">Account</Link>
          </div>
        </div>
        <div className="footer-meta">
          <span>© {new Date().getFullYear()} Intersections Curation Co.</span>
          <span>Curated quarterly · No affiliates</span>
        </div>
      </div>
    </footer>
  );
}
