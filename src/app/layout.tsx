import type { Metadata } from "next";
import Link from "next/link";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "38Limited Journal — Interactive Experiments & Notes",
    template: "%s | 38Limited Journal",
  },
  description:
    "Interactive 3D games, creative engineering experiments, and studio notes from 38Limited.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="brand">
              <span className="brand-mark">38</span>
              <span className="brand-text">
                <strong>38LIMITED</strong>
                <span className="brand-sub">Journal</span>
              </span>
            </Link>
            <nav className="nav-links">
              <Link href="/">Journal</Link>
              <Link href="/posts/griffon-time-desert-paws" className="nav-pill">
                Play Griffon Time
              </Link>
              <a
                href="https://38limited.com"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-external"
              >
                38limited.com ↗
              </a>
            </nav>
          </div>
        </header>

        <main>{children}</main>

        <footer className="site-footer">
          <div className="container footer-inner">
            <p>
              <strong>38Limited Journal</strong> — Creative experiments &amp;
              interactive builds.
            </p>
            <p className="footer-note">
              Standalone journal ahead of the upcoming{" "}
              <a
                href="https://38limited.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                38limited.com
              </a>{" "}
              site overhaul.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
