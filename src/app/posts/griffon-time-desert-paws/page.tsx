import type { Metadata } from "next";
import Link from "next/link";
import { GamePlayer } from "@/components/GamePlayer";

export const metadata: Metadata = {
  title: "Griffon Time: Desert Paws — Playable 3D Game",
  description:
    "Play Griffon Time: Desert Paws directly in your browser. Feed Lucky & Moose on time in a sunlit Arizona home, manipulate the 24-hour timeline, and toss treats.",
};

export default function GriffonTimePostPage() {
  return (
    <>
      <header className="article-header">
        <div className="container">
          <Link href="/" className="back-link">
            ← Back to 38Limited Journal
          </Link>
          <div className="post-meta" style={{ marginBottom: 12 }}>
            <span>December 27, 2026</span>
            <span>•</span>
            <span>Interactive Release #01</span>
          </div>
          <h1 className="article-title">
            Griffon Time: Desert Paws — Lucky &amp; Moose in Arizona
          </h1>
          <p className="article-subtitle">
            An interactive 3D diorama built in Blender 5.3 and Godot 4.8,
            exported straight to WebAssembly so you can play right here in the
            browser.
          </p>
          <div className="tag-row">
            <span className="tag">Godot 4.8</span>
            <span className="tag">Blender 5.3</span>
            <span className="tag">WebAssembly / WebGL2</span>
            <span className="tag">Brussels Griffons</span>
          </div>
        </div>
      </header>

      <section className="stage-section">
        <div className="container">
          <GamePlayer />
        </div>
      </section>

      <article id="behind-the-build" className="article-prose">
        <div className="container-narrow">
          <h2>Meet the Two Brussels Griffons</h2>
          <p>
            Every Brussels Griffon has an unmistakable personality—expressive
            bearded faces, big soulful eyes, and strong opinions about meal
            schedules. This little simulation captures the daily rhythm of two
            very different brothers living in a sunlit Arizona home.
          </p>

          <div className="dog-grid">
            <div className="dog-card">
              <h3>Lucky</h3>
              <span className="dog-role" style={{ color: "var(--amber)" }}>
                BLACK GRIFFON • CHUBBY • 5:00 AM EARLY BIRD
              </span>
              <p style={{ marginBottom: 0, fontSize: "0.95rem" }}>
                A slightly rounder barrel-chested sweetheart who lives for his{" "}
                <strong>5:00 AM breakfast</strong> and{" "}
                <strong>4:30 PM dinner</strong>. Whenever Moose leaves kibble
                sitting out, Lucky tries to tiptoe over for a sneaky snack—toss
                a bone treat into the living room to distract him!
              </p>
            </div>
            <div className="dog-card">
              <h3>Moose</h3>
              <span className="dog-role" style={{ color: "var(--turquoise)" }}>
                BROWN GRIFFON • LEAN • ALL-DAY GRAZER
              </span>
              <p style={{ marginBottom: 0, fontSize: "0.95rem" }}>
                Slightly leaner and sprightlier with a classic dark Griffon
                beard, Moose likes to graze gradually throughout the day—and
                will immediately sprint over to bark and{" "}
                <strong>protect his bowl</strong> whenever Lucky creeps too
                close.
              </p>
            </div>
          </div>

          <figure className="figure-card">
            <img
              src="/images/griffon-time/griffons_preview.png"
              alt="Side-by-side Blender studio render of Moose (brown Brussels Griffon) and Lucky (black Brussels Griffon)"
            />
            <figcaption>
              Blender 5.3 studio turnaround comparing Moose&apos;s leaner red
              chestnut build and dark Griffon beard with Lucky&apos;s rounder
              charcoal-black silhouette.
            </figcaption>
          </figure>

          <h2>An Arizona Open-Floor-Plan Home</h2>
          <p>
            The house opens from a walnut-door entryway straight into an open
            floor plan: a Southwest kitchen to the left (with shaker cabinetry,
            copper range hood, quartz waterfall island, glass treat jar, and
            Lucky &amp; Moose&apos;s dedicated feeding mat) and a cozy living
            room to the right anchored by a woven Kilim area rug and a glowing
            Adobe Kiva fireplace. Every other surface is honed Arizona
            travertine stone tile catching the shifting Sonoran Desert light.
          </p>
          <p>
            Use the <strong>24-hour timeline scrubber</strong> at the bottom of
            the game to sweep from a 4:50 AM desert sunrise through crisp
            high-noon sunbeams to a golden 4:30 PM sunset—or click{" "}
            <strong>Owner Comes Home!</strong> anytime to watch both Griffons
            drop everything and bolt to the entryway.
          </p>

          <div className="gallery-grid">
            <figure className="figure-card">
              <img
                src="/images/griffon-time/shot_01_overview_dawn_450am.png"
                alt="4:50 AM Arizona sunrise — Lucky waiting grumpily by his bowl"
              />
              <figcaption>
                4:51 AM Arizona sunrise—Lucky gets grumpy as 5:00 AM breakfast
                approaches.
              </figcaption>
            </figure>
            <figure className="figure-card">
              <img
                src="/images/griffon-time/shot_02_overview_noon_1230pm.png"
                alt="12:30 PM Desert High Noon sunlight across the travertine tiles and Southwestern rug"
              />
              <figcaption>
                12:30 PM Desert High Noon—travertine stone, Kilim rug, and
                Saguaro views.
              </figcaption>
            </figure>
            <figure className="figure-card">
              <img
                src="/images/griffon-time/shot_04_closeup_kitchen_bowls.png"
                alt="Close-up of Moose defending his kibble bowl from sneaky Lucky"
              />
              <figcaption>
                Kitchen bowl rivalry—Moose catches Lucky sneaking toward his
                grazing kibble.
              </figcaption>
            </figure>
            <figure className="figure-card">
              <img
                src="/images/griffon-time/shot_05_owner_homecoming.png"
                alt="Lucky and Moose rushing to the entryway as the owner walks through the front door"
              />
              <figcaption>
                Owner homecoming—the front door swings open and both Griffons
                sprint to greet!
              </figcaption>
            </figure>
          </div>
        </div>
      </article>
    </>
  );
}
