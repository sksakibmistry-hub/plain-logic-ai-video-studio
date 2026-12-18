import React from "react";
import {
  AbsoluteFill,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CameraStage,
  ParallaxLayer,
  SceneTransitionShell,
} from "../../studio2d/CameraStage";
import { CenteredEditorialHeader } from "../../studio2d/primitives";
import { EASE_OUT_EXPO, STUDIO_THEME } from "../../studio2d/theme";

/**
 * Scene 1: Golden sunset sea-bridge intro using hzmb-sunset.jpg.
 */
export const HzmbIntroScene: React.FC<{ title: string; duration: number }> = ({
  title,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 16, stiffness: 95 },
  });
  const titleReveal = interpolate(frame, [4, 24], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineW = interpolate(frame, [10, 42], [0, 340], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const photoZoom = interpolate(frame, [0, duration], [1.02, 1.1]);

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={10} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: -10, y: 6, zoom: 1.02 },
          { frame: duration, x: 10, y: -6, zoom: 1.08 },
        ]}
      >
        <ParallaxLayer depth={0.3} baseScale={1.12}>
          <Img
            src={staticFile("images/hzmb-sunset.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 45%",
              filter: "blur(28px) brightness(0.42) saturate(1.35)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(125deg, rgba(7,17,33,0.9) 0%, rgba(217,119,6,0.2) 55%, rgba(7,17,33,0.78) 100%)",
            }}
          />
        </ParallaxLayer>

        <ParallaxLayer depth={1.0}>
          <div
            style={{
              position: "absolute",
              left: 112,
              top: 220,
              width: 900,
              opacity: titleReveal,
              transform: `translateY(${(1 - titleReveal) * 24}px)`,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 22px",
                borderRadius: 999,
                backgroundColor: "rgba(251, 191, 36, 0.18)",
                border: "1.5px solid rgba(251, 191, 36, 0.55)",
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#fde68a",
                marginBottom: 22,
              }}
            >
              <span
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: "50%",
                  backgroundColor: "#fbbf24",
                }}
              />
              Pearl River Delta • China
            </div>
            <h1
              style={{
                fontSize: 82,
                fontWeight: 900,
                color: "#ffffff",
                margin: 0,
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
                textShadow: "0 14px 40px rgba(2, 6, 23, 0.72)",
              }}
            >
              {title}
            </h1>
            <div
              style={{
                width: lineW,
                height: 5,
                borderRadius: 3,
                marginTop: 26,
                background: "linear-gradient(90deg, #fbbf24 0%, #38bdf8 100%)",
              }}
            />
          </div>

          <div
            style={{
              position: "absolute",
              right: 120,
              top: 100,
              width: 560,
              height: 765,
              borderRadius: 28,
              overflow: "hidden",
              border: "2.5px solid rgba(251, 191, 36, 0.45)",
              boxShadow: "0 28px 70px rgba(2, 6, 23, 0.78)",
              opacity: cardSpring,
              transform: `translateY(${(1 - cardSpring) * 30}px)`,
            }}
          >
            <Img
              src={staticFile("images/hzmb-sunset.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 45%",
                transform: `scale(${photoZoom})`,
              }}
            />
          </div>
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 2: Real aerial drone video (hzmb-aerial.mp4) paired with a sequential
 * 3-part modular system breakdown (Bridges + Artificial Islands + Underwater Tunnel).
 */
export const TransportSystemScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const modules = [
    {
      num: "01",
      title: "Multi-Span Sea Bridges",
      desc: "Viaducts & cable-stayed towers across open water",
      accent: "#38bdf8",
      startFrame: 92,
    },
    {
      num: "02",
      title: "Artificial Islands",
      desc: "Man-made sea portals linking bridge to tunnel",
      accent: "#fbbf24",
      startFrame: 136,
    },
    {
      num: "03",
      title: "Underwater Tunnel",
      desc: "6.7 km immersed tube beneath the sea floor",
      accent: "#22d3ee",
      startFrame: 178,
    },
  ];

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 10, y: 6, zoom: 1.0 },
          { frame: duration, x: -10, y: -6, zoom: 1.05 },
        ]}
      >
        <ParallaxLayer depth={0.25} baseScale={1.1}>
          <OffthreadVideo
            src={staticFile("videos/hzmb-aerial.mp4")}
            muted
            startFrom={0}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "blur(26px) brightness(0.36) saturate(1.2)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(110deg, rgba(7,17,33,0.7) 0%, rgba(7,17,33,0.92) 60%)",
            }}
          />
        </ParallaxLayer>

        <ParallaxLayer depth={1.0}>
          {/* Left: Crisp vertical aerial drone footage */}
          <div
            style={{
              position: "absolute",
              left: 120,
              top: 175,
              width: 520,
              height: 705,
              borderRadius: 28,
              overflow: "hidden",
              border: "2.5px solid rgba(56, 189, 248, 0.45)",
              boxShadow: "0 26px 68px rgba(2, 6, 23, 0.78)",
            }}
          >
            <OffthreadVideo
              src={staticFile("videos/hzmb-aerial.mp4")}
              muted
              startFrom={0}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>

          {/* Right: Animated 3-module system stack */}
          <div
            style={{
              position: "absolute",
              right: 120,
              top: 235,
              width: 1040,
              display: "flex",
              flexDirection: "column",
              gap: 28,
            }}
          >
            {modules.map((m) => {
              const p = spring({
                frame: frame - m.startFrame,
                fps,
                config: { damping: 16, stiffness: 115 },
              });
              const active = frame >= m.startFrame;
              return (
                <div
                  key={m.num}
                  style={{
                    opacity: active ? Math.max(0.25, p) : 0.22,
                    transform: `translateX(${(1 - Math.min(1, Math.max(0, p))) * 46}px)`,
                    display: "flex",
                    alignItems: "center",
                    gap: 28,
                    background: active
                      ? "linear-gradient(135deg, rgba(15, 34, 61, 0.92) 0%, rgba(7, 17, 33, 0.94) 100%)"
                      : "rgba(15, 34, 61, 0.45)",
                    border: `2px solid ${active ? m.accent : "rgba(148, 163, 184, 0.22)"}`,
                    borderRadius: 22,
                    padding: "26px 34px",
                    boxShadow: active ? "0 18px 46px rgba(2, 6, 23, 0.55)" : "none",
                  }}
                >
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: 18,
                      backgroundColor: active ? m.accent : "rgba(148,163,184,0.2)",
                      color: "#071121",
                      fontSize: 28,
                      fontWeight: 900,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {m.num}
                  </div>
                  <div>
                    <div style={{ fontSize: 34, fontWeight: 900, color: "#ffffff" }}>
                      {m.title}
                    </div>
                    <div style={{ fontSize: 22, color: "#cbd5e1", marginTop: 4 }}>
                      {m.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Integrated Megastructure"
            title="More Than Just a Bridge"
            highlightText="Transport System"
            accentColor={STUDIO_THEME.colors.skyBlue}
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};
