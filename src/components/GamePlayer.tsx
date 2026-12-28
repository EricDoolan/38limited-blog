"use client";

import { useRef, useState } from "react";

export function GamePlayer() {
  const [launched, setLaunched] = useState(false);
  const [instanceKey, setInstanceKey] = useState(0);
  const shellRef = useRef<HTMLDivElement>(null);

  const toggleFullscreen = async () => {
    const el = shellRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      await el.requestFullscreen?.();
    } else {
      await document.exitFullscreen?.();
    }
  };

  return (
    <div className="game-shell" ref={shellRef}>
      <div className="game-toolbar">
        <div className="game-toolbar-title">
          <span className="live-dot" />
          <span>Griffon Time: Desert Paws — Godot 4.8 WebGL2 Build</span>
        </div>
        <div className="toolbar-actions">
          {launched && (
            <button
              type="button"
              className="toolbar-btn"
              onClick={() => setInstanceKey((k) => k + 1)}
            >
              Restart
            </button>
          )}
          <button
            type="button"
            className="toolbar-btn"
            onClick={toggleFullscreen}
          >
            Fullscreen
          </button>
        </div>
      </div>

      <div className="game-viewport">
        {launched ? (
          <iframe
            key={instanceKey}
            src="/games/griffon-time/index.html"
            title="Griffon Time: Desert Paws"
            className="game-iframe"
            allow="autoplay; fullscreen; gamepad"
            allowFullScreen
          />
        ) : (
          <div
            className="game-cover"
            style={{
              backgroundImage:
                "url('/images/griffon-time/shot_03_overview_sunset_430pm.png')",
            }}
          >
            <div className="game-cover-inner">
              <h2>Play Griffon Time: Desert Paws</h2>
              <p>
                Scrub the 24-hour Arizona sun, feed Lucky &amp; Moose on time at
                5:00 AM and 4:30 PM, toss treats to distract Lucky from
                Moose&apos;s bowl, and welcome the owner home.
              </p>
              <button
                type="button"
                className="play-launch-btn"
                onClick={() => setLaunched(true)}
              >
                ▶ Launch Interactive 3D Game
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="controls-bar">
        <div className="control-chip">
          <span className="control-key">Timeline</span>
          <span>Drag 24-hr sun &amp; mood scrubber</span>
        </div>
        <div className="control-chip">
          <span className="control-key">Click Bowls</span>
          <span>Feed Lucky (5 AM) &amp; Moose</span>
        </div>
        <div className="control-chip">
          <span className="control-key">T / Space</span>
          <span>Toss crunchy bone treats</span>
        </div>
        <div className="control-chip">
          <span className="control-key">O</span>
          <span>Trigger Owner Comes Home!</span>
        </div>
        <div className="control-chip">
          <span className="control-key">Right-Drag</span>
          <span>Orbit camera &amp; scroll zoom</span>
        </div>
      </div>
    </div>
  );
}
