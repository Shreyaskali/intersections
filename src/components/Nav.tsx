"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth, UserButton, SignInButton } from "@clerk/nextjs";

export default function Nav() {
  const pathname = usePathname();
  const { isSignedIn } = useAuth();

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  return (
    <nav className="nav">
      <div className="container">
        <div className="nav-row">
          <Link href="/" className="brand">
            <span className="brand-mark" aria-hidden />
            <span>Intersections</span>
          </Link>

          <div className="nav-links">
            <Link href="/" className={isActive("/") ? "active" : ""}>Home</Link>
            <Link href="/paths" className={isActive("/paths") ? "active" : ""}>Paths</Link>
            <Link href="/about" className={isActive("/about") ? "active" : ""}>About</Link>
          </div>

          <div className="nav-cta">
            {isSignedIn ? (
              <>
                <UserButton />
                <Link href="/account" className="btn btn-ghost btn-sm">Account</Link>
              </>
            ) : (
              <SignInButton mode="redirect">
                <button className="btn btn-ghost btn-sm">Account</button>
              </SignInButton>
            )}
            <Link href="/paths" className="btn btn-primary btn-sm">Browse Paths</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
