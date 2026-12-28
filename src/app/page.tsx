import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="container">
          <span className="eyebrow">38Limited • Studio Journal</span>
          <h1 className="home-title">
            Interactive worlds, playful tools, and experiments in the open.
          </h1>
          <p className="home-lead">
            Welcome to the standalone 38Limited Journal—a home for playable
            prototypes, 3D builds, and behind-the-scenes notes while the main{" "}
            <a
              href="https://38limited.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--terracotta)",
                textDecoration: "underline",
                textUnderlineOffset: "3px",
              }}
            >
              38limited.com
            </a>{" "}
            site remains untouched ahead of its full overhaul.
          </p>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          <article className="featured-card">
            <Link
              href="/posts/griffon-time-desert-paws"
              className="featured-media"
            >
              <img
                src="/images/griffon-time/shot_03_overview_sunset_430pm.png"
                alt="Griffon Time: Desert Paws — Lucky and Moose waiting at their bowls during an Arizona 4:30 PM sunset"
              />
              <span className="featured-badge">
                PLAYABLE IN BROWSER • 3D WEBGL2
              </span>
            </Link>

            <div className="featured-body">
              <div className="post-meta">
                <span>December 2026</span>
                <span>•</span>
                <span>Godot 4.8 + Blender 5.3</span>
              </div>
              <h2>
                <Link href="/posts/griffon-time-desert-paws">
                  Griffon Time: Desert Paws — Lucky &amp; Moose in an Arizona
                  Home
                </Link>
              </h2>
              <p>
                Meet Lucky (a chubby black Brussels Griffon who lives for his
                5:00 AM breakfast) and Moose (a leaner brown Griffon who grazes
                all day and fiercely protects his bowl). Scrub the 24-hour
                Sonoran Desert sun, toss treats, and watch them sprint to the
                entryway when the owner walks in.
              </p>
              <div className="cta-row">
                <Link
                  href="/posts/griffon-time-desert-paws"
                  className="btn-primary"
                >
                  ▶ Play in Browser
                </Link>
                <Link
                  href="/posts/griffon-time-desert-paws#behind-the-build"
                  className="btn-secondary"
                >
                  Read Devlog
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
