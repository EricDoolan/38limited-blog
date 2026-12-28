import type { Metadata } from "next";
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
            <a href="https://38limited.com/" className="brand" aria-label="38Limited home">
              <span className="brand-mark">38</span>
              <span className="brand-text">
                <strong>38LIMITED</strong>
                <span className="brand-sub">Journal</span>
              </span>
            </a>
            <nav className="nav-links" aria-label="Primary navigation">
              <a href="https://38limited.com/">Home</a>
              <a
                href="https://38limited.com/blog/"
                aria-current="page"
                className="nav-pill"
              >
                Blog
              </a>
              <a href="https://38limited.com/lab/">Lab</a>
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
              Explore{" "}
              <a href="https://38limited.com/">Home</a> ·{" "}
              <a href="https://38limited.com/blog/">Blog</a> ·{" "}
              <a href="https://38limited.com/lab/">Lab</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
