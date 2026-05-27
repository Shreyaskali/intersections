import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--loaded-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--loaded-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--loaded-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Intersections — Learn at the intersections that matter",
  description:
    "Curated learning paths at the intersections of AI, Finance, Cloud, Architecture, Leadership, and Entrepreneurship. Someone smart pre-read the internet and kept only what matters.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        className={`${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      >
        <body>
          <div className="page-frame">{children}</div>
        </body>
      </html>
    </ClerkProvider>
  );
}
