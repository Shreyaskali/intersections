"use client";

export default function ScrollToFree() {
  return (
    <a
      href="#free-section"
      className="btn btn-secondary btn-lg"
      onClick={(e) => {
        e.preventDefault();
        document.getElementById("free-section")?.scrollIntoView({ behavior: "smooth" });
      }}
    >
      Start Free
    </a>
  );
}
