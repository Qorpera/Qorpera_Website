"use client";

import { memo, useEffect, useRef, useState } from "react";
import { AtlasShowcaseFrame } from "@/motion/atlas/AtlasShowcase";
import {
  ATLAS_BEATS,
  ATLAS_DURATION_SECONDS,
  ATLAS_DURATION_FRAMES,
  ATLAS_FPS,
  ATLAS_HEIGHT,
  ATLAS_WIDTH,
  atlasMotionFrame,
} from "@/motion/atlas/config";
import {
  inspirationSections,
  playableItems,
  type InspirationItem,
  type InspirationShot,
} from "./reference-data";
import { AtlasComponentLab } from "./component-lab";

export function AtlasShowcasePreview() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const frameRef = useRef(0);
  const playbackAnchorRef = useRef<{ frameStart: number; wallStart: number } | null>(null);
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(1280);
  const [viewportElement, setViewportElement] = useState<HTMLDivElement | null>(null);
  const [workspaceMode, setWorkspaceMode] = useState<"timeline" | "components">("timeline");
  const currentBeat = ATLAS_BEATS.find((beat) => frame >= beat.start && frame < beat.end) ?? ATLAS_BEATS[0];
  const previewScale = viewportWidth / ATLAS_WIDTH;
  const motionFrame = atlasMotionFrame(frame);

  useEffect(() => {
    if (!viewportElement) return;

    const updateViewportWidth = (width: number) => {
      if (width > 0) {
        setViewportWidth(width);
      }
    };

    updateViewportWidth(viewportElement.getBoundingClientRect().width);

    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? viewportElement.getBoundingClientRect().width;
      updateViewportWidth(width);
    });

    observer.observe(viewportElement);
    return () => observer.disconnect();
  }, [viewportElement]);

  useEffect(() => {
    if (!playing) return;

    let animationFrame = 0;
    const tick = () => {
      const anchor = playbackAnchorRef.current;
      if (!anchor) return;

      const elapsedFrames = ((performance.now() - anchor.wallStart) / 1000) * ATLAS_FPS;
      const rawFrame = anchor.frameStart + elapsedFrames;
      const nextFrame = Math.floor(((rawFrame % ATLAS_DURATION_FRAMES) + ATLAS_DURATION_FRAMES) % ATLAS_DURATION_FRAMES);
      frameRef.current = nextFrame;
      setFrame(nextFrame);

      const audio = audioRef.current;
      if (audio) {
        const expectedTime = nextFrame / ATLAS_FPS;
        if (Math.abs(audio.currentTime - expectedTime) > 0.12) {
          audio.currentTime = expectedTime;
        }
      }

      animationFrame = window.requestAnimationFrame(tick);
    };

    animationFrame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(animationFrame);
  }, [playing]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!playing) {
      audio.pause();
      return;
    }

    audio.currentTime = frameRef.current / ATLAS_FPS;
    void audio.play().catch(() => undefined);
  }, [playing]);

  const togglePlayback = () => {
    if (playing) {
      playbackAnchorRef.current = null;
      audioRef.current?.pause();
      setPlaying(false);
      return;
    }

    if (audioRef.current) {
      audioRef.current.currentTime = frameRef.current / ATLAS_FPS;
    }
    playbackAnchorRef.current = { frameStart: frame, wallStart: performance.now() };
    setPlaying(true);
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "28px",
        background: "#101113",
        color: "#f7f4ee",
        fontFamily: 'ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <audio ref={audioRef} src="/demos/atlas-showcase-audio.wav" preload="auto" />
      <header style={{ display: "flex", alignItems: "end", justifyContent: "space-between", gap: 24 }}>
        <div>
          <div style={{ color: "rgba(247,244,238,.58)", fontSize: 12, fontWeight: 850, letterSpacing: ".16em", textTransform: "uppercase" }}>
            Qorpera Atlas
          </div>
          <h1 style={{ margin: "8px 0 0", fontSize: 28, letterSpacing: "-.04em" }}>Motion workspace</h1>
        </div>
        <div style={{ color: "rgba(247,244,238,.62)", fontSize: 13, fontWeight: 750 }}>
          frame {frame} / {currentBeat.label} / {ATLAS_FPS}fps
        </div>
      </header>

      <nav style={{ display: "flex", gap: 8, marginTop: 18 }}>
        {(["timeline", "components"] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => setWorkspaceMode(mode)}
            style={{
              height: 36,
              padding: "0 13px",
              border: "1px solid rgba(255,255,255,.16)",
              borderRadius: 8,
              background: workspaceMode === mode ? "#f7f4ee" : "rgba(255,255,255,.06)",
              color: workspaceMode === mode ? "#101113" : "#f7f4ee",
              cursor: "pointer",
              fontSize: 12,
              fontWeight: 850,
            }}
          >
            {mode === "timeline" ? "Timeline" : "Components"}
          </button>
        ))}
      </nav>

      {workspaceMode === "timeline" ? (
        <>
      <section
        style={{
          marginTop: 24,
          width: "min(100%, 1280px)",
          border: "1px solid rgba(255,255,255,.12)",
          borderRadius: 10,
          overflow: "hidden",
          background: "#050505",
          boxShadow: "0 36px 96px rgba(0,0,0,.36)",
        }}
      >
        <div ref={setViewportElement} style={{ position: "relative", width: "100%", aspectRatio: "16 / 9", overflow: "hidden" }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: ATLAS_WIDTH,
              height: ATLAS_HEIGHT,
              transform: `scale(${previewScale})`,
              transformOrigin: "top left",
            }}
          >
            <AtlasShowcaseFrame frame={motionFrame} playbackFrame={frame} debug />
          </div>
        </div>
      </section>

      <section
        style={{
          width: "min(100%, 1280px)",
          marginTop: 14,
          display: "grid",
          gridTemplateColumns: "auto 1fr auto",
          alignItems: "center",
          gap: 12,
        }}
      >
        <button
          type="button"
          onClick={togglePlayback}
          style={{
            height: 38,
            padding: "0 16px",
            border: "1px solid rgba(255,255,255,.18)",
            borderRadius: 8,
            background: playing ? "#f7f4ee" : "rgba(255,255,255,.08)",
            color: playing ? "#101113" : "#f7f4ee",
            fontSize: 13,
            fontWeight: 850,
            cursor: "pointer",
          }}
        >
          {playing ? "Pause" : "Play"}
        </button>
        <input
          type="range"
          min={0}
          max={ATLAS_DURATION_FRAMES - 1}
          value={frame}
          onChange={(event) => {
            const nextFrame = Number(event.target.value);
            frameRef.current = nextFrame;
            setFrame(nextFrame);
            if (audioRef.current) {
              audioRef.current.currentTime = nextFrame / ATLAS_FPS;
            }
            playbackAnchorRef.current = playing ? { frameStart: nextFrame, wallStart: performance.now() } : null;
          }}
          style={{ width: "100%" }}
        />
        <div style={{ color: "rgba(247,244,238,.62)", fontSize: 13, fontWeight: 800, minWidth: 58, textAlign: "right" }}>
          {formatTimestamp(frame / ATLAS_FPS)} / {formatTimestamp(ATLAS_DURATION_SECONDS)}
        </div>
      </section>

      <section
        style={{
          width: "min(100%, 1280px)",
          marginTop: 18,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
          gap: 8,
        }}
      >
        {ATLAS_BEATS.map((beat) => (
          <div
            key={beat.id}
            style={{
              padding: "10px 11px",
              border: "1px solid rgba(255,255,255,.1)",
              borderRadius: 8,
              background: frame >= beat.start && frame < beat.end ? "rgba(255,255,255,.14)" : "rgba(255,255,255,.04)",
              cursor: "pointer",
            }}
            onClick={() => {
              frameRef.current = beat.start;
              setFrame(beat.start);
              if (audioRef.current) {
                audioRef.current.currentTime = beat.start / ATLAS_FPS;
              }
              playbackAnchorRef.current = playing ? { frameStart: beat.start, wallStart: performance.now() } : null;
            }}
          >
            <div style={{ fontSize: 11, fontWeight: 900, color: "rgba(247,244,238,.52)" }}>
              {framesToTime(beat.start)}-{framesToTime(beat.end)}
            </div>
            <div style={{ marginTop: 4, fontSize: 12, fontWeight: 850 }}>{beat.label}</div>
          </div>
        ))}
      </section>

      <InspirationLibrary />
        </>
      ) : (
        <AtlasComponentLab />
      )}
    </main>
  );
}

function framesToTime(frame: number) {
  return `${(frame / ATLAS_FPS).toFixed(1)}s`;
}

const InspirationLibrary = memo(function InspirationLibrary() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeVideo, setActiveVideo] = useState(playableItems[0]);
  const [activeShot, setActiveShot] = useState<InspirationShot | null>(playableItems[0].shots?.[0] ?? null);
  const [youtubeStart, setYoutubeStart] = useState(playableItems[0].videoStart ?? playableItems[0].shots?.[0]?.start ?? 0);
  const embedUrl = activeVideo.videoId
    ? `https://www.youtube-nocookie.com/embed/${activeVideo.videoId}?rel=0&modestbranding=1${youtubeStart ? `&start=${Math.floor(youtubeStart)}` : ""}`
    : "";
  const activeKey = activeVideo.videoId ?? activeVideo.videoSrc;

  const selectReference = (item: InspirationItem) => {
    if (!item.videoId && !item.videoSrc) return;

    const firstShot = item.shots?.[0] ?? null;
    setActiveVideo(item);
    setActiveShot(firstShot);
    setYoutubeStart(item.videoStart ?? firstShot?.start ?? 0);
  };

  const selectShot = (shot: InspirationShot) => {
    setActiveShot(shot);

    if (activeVideo.videoSrc) {
      if (videoRef.current) {
        videoRef.current.currentTime = shot.start;
      }
      return;
    }

    setYoutubeStart(shot.start);
  };

  return (
    <section
      style={{
        width: "min(100%, 1280px)",
        marginTop: 54,
        paddingTop: 28,
        borderTop: "1px solid rgba(255,255,255,.12)",
      }}
    >
      <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", gap: 24, flexWrap: "wrap" }}>
        <div>
          <div style={{ color: "rgba(247,244,238,.48)", fontSize: 12, fontWeight: 900, letterSpacing: ".16em", textTransform: "uppercase" }}>
            Reference library
          </div>
          <h2 style={{ margin: "8px 0 0", fontSize: 24, letterSpacing: "-.035em" }}>AI platform demo inspiration</h2>
        </div>
        <div style={{ color: "rgba(247,244,238,.54)", fontSize: 12, fontWeight: 750 }}>
          {playableItems.length} embedded walkthroughs
        </div>
      </div>

      <div
        style={{
          marginTop: 22,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))",
          gap: 14,
          alignItems: "stretch",
        }}
      >
        <div
          style={{
            border: "1px solid rgba(255,255,255,.12)",
            borderRadius: 8,
            overflow: "hidden",
            background: "#050505",
            boxShadow: "0 28px 84px rgba(0,0,0,.24)",
          }}
        >
          {activeVideo.videoSrc ? (
            <video
              ref={videoRef}
              key={activeVideo.videoSrc}
              controls
              poster={activeVideo.poster}
              src={activeVideo.videoSrc}
              style={{ display: "block", width: "100%", aspectRatio: "16 / 9", background: "#050505" }}
            />
          ) : (
            <iframe
              key={`${activeVideo.videoId}-${youtubeStart}`}
              title={`${activeVideo.provider} ${activeVideo.title}`}
              src={embedUrl}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={{ display: "block", width: "100%", aspectRatio: "16 / 9", border: 0 }}
            />
          )}
        </div>
        <div
          style={{
            padding: 16,
            border: "1px solid rgba(255,255,255,.1)",
            borderRadius: 8,
            background: "rgba(255,255,255,.045)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
            <span
              style={{
                height: 9,
                width: 44,
                borderRadius: 999,
                background: activeVideo.accent,
                boxShadow: `0 0 24px ${activeVideo.accent}66`,
              }}
            />
            <span style={{ color: "rgba(247,244,238,.46)", fontSize: 11, fontWeight: 850 }}>{activeVideo.date}</span>
          </div>
          <div style={{ marginTop: 18, color: "rgba(247,244,238,.5)", fontSize: 11, fontWeight: 900, letterSpacing: ".14em", textTransform: "uppercase" }}>
            Now watching
          </div>
          <h3 style={{ margin: "7px 0 0", fontSize: 22, lineHeight: 1.05, letterSpacing: "-.03em" }}>{activeVideo.title}</h3>
          <div style={{ marginTop: 8, color: activeVideo.accent, fontSize: 12, fontWeight: 900 }}>
            {activeVideo.provider} / {activeVideo.type}
          </div>
          <p style={{ margin: "14px 0 0", color: "rgba(247,244,238,.68)", fontSize: 13, lineHeight: 1.48 }}>{activeVideo.focus}</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 16 }}>
            {activeVideo.cues.map((cue) => (
              <span
                key={cue}
                style={{
                  padding: "5px 8px",
                  border: "1px solid rgba(255,255,255,.1)",
                  borderRadius: 7,
                  color: "rgba(247,244,238,.66)",
                  background: "rgba(0,0,0,.2)",
                  fontSize: 11,
                  fontWeight: 760,
                }}
              >
                {cue}
              </span>
            ))}
          </div>
          <a
            href={activeVideo.url}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              height: 34,
              marginTop: 18,
              padding: "0 12px",
              border: "1px solid rgba(255,255,255,.16)",
              borderRadius: 8,
              color: "#f7f4ee",
              textDecoration: "none",
              fontSize: 12,
              fontWeight: 850,
              background: "rgba(255,255,255,.06)",
            }}
          >
            Open source
          </a>
        </div>
      </div>

      <ShotBreakdown item={activeVideo} activeShot={activeShot} onSelectShot={selectShot} />

      {inspirationSections.map((section) => (
        <div key={section.title} style={{ marginTop: 28 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
            <span style={{ color: "rgba(247,244,238,.44)", fontSize: 11, fontWeight: 900, letterSpacing: ".15em", textTransform: "uppercase" }}>
              {section.eyebrow}
            </span>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 900 }}>{section.title}</h3>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(258px, 1fr))",
              gap: 10,
            }}
          >
            {section.items.map((item) => (
              <InspirationCard
                key={`${item.provider}-${item.title}`}
                item={item}
                active={activeKey === (item.videoId ?? item.videoSrc)}
                onWatch={() => {
                  selectReference(item);
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
});

function ShotBreakdown({
  item,
  activeShot,
  onSelectShot,
}: {
  item: InspirationItem;
  activeShot: InspirationShot | null;
  onSelectShot: (shot: InspirationShot) => void;
}) {
  const shots = item.shots ?? [];

  return (
    <div
      style={{
        marginTop: 14,
        padding: 14,
        border: "1px solid rgba(255,255,255,.1)",
        borderRadius: 8,
        background: "rgba(255,255,255,.04)",
      }}
    >
      <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", gap: 18, flexWrap: "wrap" }}>
        <div>
          <div style={{ color: "rgba(247,244,238,.48)", fontSize: 11, fontWeight: 900, letterSpacing: ".15em", textTransform: "uppercase" }}>
            Shot breakdown
          </div>
          <h3 style={{ margin: "6px 0 0", fontSize: 16, fontWeight: 900 }}>{item.title}</h3>
        </div>
        <div style={{ color: "rgba(247,244,238,.5)", fontSize: 12, fontWeight: 780 }}>
          {shots.length ? `${shots.length} annotated cuts` : "No shot map yet"}
        </div>
      </div>

      {shots.length ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 10, marginTop: 14 }}>
          {shots.map((shot) => {
            const active = activeShot?.start === shot.start && activeShot.label === shot.label;

            return (
              <button
                key={`${shot.start}-${shot.label}`}
                type="button"
                onClick={() => onSelectShot(shot)}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "stretch",
                  gap: 9,
                  minHeight: 228,
                  padding: 12,
                  border: active ? `1px solid ${item.accent}` : "1px solid rgba(255,255,255,.1)",
                  borderRadius: 8,
                  background: active ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.18)",
                  color: "#f7f4ee",
                  textAlign: "left",
                  cursor: "pointer",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
                  <span style={{ color: item.accent, fontSize: 12, fontWeight: 900 }}>
                    {formatTimestamp(shot.start)}-{formatTimestamp(shot.end)}
                  </span>
                  <span style={{ color: "rgba(247,244,238,.46)", fontSize: 11, fontWeight: 850 }}>{shot.sceneType}</span>
                </div>
                <div style={{ fontSize: 15, fontWeight: 900, letterSpacing: "-.015em" }}>{shot.label}</div>
                <ShotNote label="Motion" value={shot.motion} />
                <ShotNote label="UI" value={shot.ui} />
                <ShotNote label="Atlas reuse" value={shot.reuseForAtlas} />
                {shot.avoid ? <ShotNote label="Avoid" value={shot.avoid} muted /> : null}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: "auto", paddingTop: 3 }}>
                  {shot.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        padding: "4px 6px",
                        border: "1px solid rgba(255,255,255,.1)",
                        borderRadius: 6,
                        color: "rgba(247,244,238,.62)",
                        background: "rgba(255,255,255,.035)",
                        fontSize: 10,
                        fontWeight: 760,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <p style={{ margin: "12px 0 0", color: "rgba(247,244,238,.62)", fontSize: 13, lineHeight: 1.45 }}>
          This reference is watchable, but it has not been mapped into reusable cuts yet.
        </p>
      )}
    </div>
  );
}

function ShotNote({ label, value, muted = false }: { label: string; value: string; muted?: boolean }) {
  return (
    <div style={{ fontSize: 12, lineHeight: 1.35 }}>
      <span style={{ color: muted ? "rgba(247,244,238,.4)" : "rgba(247,244,238,.5)", fontWeight: 900 }}>{label}: </span>
      <span style={{ color: muted ? "rgba(247,244,238,.52)" : "rgba(247,244,238,.7)", fontWeight: 650 }}>{value}</span>
    </div>
  );
}

function InspirationCard({
  item,
  active,
  onWatch,
}: {
  item: InspirationItem;
  active: boolean;
  onWatch: () => void;
}) {
  const hasPlayableDemo = Boolean(item.videoId || item.videoSrc);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: 232,
        padding: 14,
        border: active ? `1px solid ${item.accent}` : "1px solid rgba(255,255,255,.1)",
        borderRadius: 8,
        background: active ? "rgba(255,255,255,.08)" : "rgba(255,255,255,.045)",
        color: "inherit",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <span
          style={{
            height: 9,
            width: 38,
            borderRadius: 999,
            background: item.accent,
            boxShadow: `0 0 22px ${item.accent}66`,
          }}
        />
        <span style={{ color: "rgba(247,244,238,.46)", fontSize: 11, fontWeight: 850 }}>{item.date}</span>
      </div>
      <div style={{ marginTop: 16, color: "rgba(247,244,238,.52)", fontSize: 11, fontWeight: 900, letterSpacing: ".12em", textTransform: "uppercase" }}>
        {item.provider}
      </div>
      <h4 style={{ margin: "6px 0 0", fontSize: 18, lineHeight: 1.08, letterSpacing: "-.025em" }}>{item.title}</h4>
      <div style={{ marginTop: 7, color: item.accent, fontSize: 12, fontWeight: 900 }}>{item.type}</div>
      <p style={{ margin: "12px 0 0", color: "rgba(247,244,238,.68)", fontSize: 13, lineHeight: 1.45 }}>{item.focus}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: "auto", paddingTop: 16 }}>
        {item.cues.map((cue) => (
          <span
            key={cue}
            style={{
              padding: "5px 7px",
              border: "1px solid rgba(255,255,255,.1)",
              borderRadius: 7,
              color: "rgba(247,244,238,.66)",
              background: "rgba(0,0,0,.18)",
              fontSize: 11,
              fontWeight: 760,
            }}
          >
            {cue}
          </span>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
        <button
          type="button"
          onClick={onWatch}
          disabled={!hasPlayableDemo}
          style={{
            height: 32,
            padding: "0 11px",
            border: "1px solid rgba(255,255,255,.16)",
            borderRadius: 8,
            background: hasPlayableDemo ? (active ? "#f7f4ee" : "rgba(255,255,255,.07)") : "rgba(255,255,255,.03)",
            color: hasPlayableDemo ? (active ? "#101113" : "#f7f4ee") : "rgba(247,244,238,.35)",
            fontSize: 12,
            fontWeight: 850,
            cursor: hasPlayableDemo ? "pointer" : "default",
          }}
        >
          {hasPlayableDemo ? (active ? "Watching" : "Watch") : "Source only"}
        </button>
        <a
          href={item.url}
          target="_blank"
          rel="noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            height: 32,
            padding: "0 11px",
            border: "1px solid rgba(255,255,255,.12)",
            borderRadius: 8,
            color: "rgba(247,244,238,.76)",
            textDecoration: "none",
            fontSize: 12,
            fontWeight: 820,
            background: "rgba(0,0,0,.16)",
          }}
        >
          Source
        </a>
      </div>
    </div>
  );
}

function formatTimestamp(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}
