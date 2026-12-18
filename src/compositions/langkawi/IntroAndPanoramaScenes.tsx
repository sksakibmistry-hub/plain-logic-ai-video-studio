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
import { StudioSvgDefs } from "../../studio2d/SvgDefs";
import {
  CenteredEditorialHeader,
  SvgCalloutPin,
} from "../../studio2d/primitives";
import { EASE_OUT_EXPO, STUDIO_THEME } from "../../studio2d/theme";

/**
 * Scene 1: Iconic curved Langkawi Sky Bridge (langkawi-curve.jpg)
 * with animated glowing curve trace across the mountain ridge.
 */
export const LangkawiIntroCurveScene: React.FC<{
  title: string;
  duration: number;
}> = ({ title, duration }) => {
  const frame = useCurrentFrame();

  const titleReveal = interpolate(frame, [4, 24], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineW = interpolate(frame, [10, 44], [0, 320], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const curveTrace = interpolate(frame, [82, 185], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleFade = interpolate(frame, [66, 92], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headerIn = interpolate(frame, [86, 110], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const arcLen = 1120;

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={10} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: -16, y: 10, zoom: 1.04 },
          { frame: duration, x: 16, y: -10, zoom: 1.13 },
        ]}
      >
        <ParallaxLayer depth={0.55} baseScale={1.08}>
          <Img
            src={staticFile("images/langkawi-curve.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "52% 48%",
              filter: "saturate(1.16) contrast(1.06)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(7,17,33,0.58) 0%, rgba(7,17,33,0.18) 50%, rgba(7,17,33,0.78) 100%)",
            }}
          />
        </ParallaxLayer>

        {/* Animated glowing arc tracing the curved walkway */}
        <ParallaxLayer depth={1.0}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="lk1" />
            {curveTrace > 0.01 && (
              <path
                d="M 1570 790 Q 940 730, 745 555 Q 615 445, 920 345"
                stroke="#fbbf24"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={arcLen}
                strokeDashoffset={arcLen * (1 - curveTrace)}
                filter="url(#lk1-glow)"
              />
            )}
          </svg>
        </ParallaxLayer>

        {/* Opening Title Lockup (0-90f) */}
        {titleFade > 0.01 && (
          <ParallaxLayer depth={1.1}>
            <AbsoluteFill
              style={{
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                paddingBottom: 60,
                opacity: titleReveal * titleFade,
                transform: `translateY(${(1 - titleReveal) * 24}px)`,
              }}
            >
              <div>
                <div
                  style={{
                    display: "inline-block",
                    padding: "8px 24px",
                    borderRadius: 999,
                    backgroundColor: "rgba(16, 185, 129, 0.22)",
                    border: "1.5px solid rgba(52, 211, 153, 0.65)",
                    fontSize: 18,
                    fontWeight: 800,
                    letterSpacing: "0.24em",
                    textTransform: "uppercase",
                    color: "#a7f3d0",
                    marginBottom: 20,
                  }}
                >
                  Kedah • Malaysia
                </div>
                <h1
                  style={{
                    fontSize: 94,
                    fontWeight: 900,
                    color: "#ffffff",
                    margin: 0,
                    letterSpacing: "-0.03em",
                    textShadow: "0 16px 40px rgba(2, 6, 23, 0.78)",
                  }}
                >
                  {title}
                </h1>
                <div
                  style={{
                    width: lineW,
                    height: 5,
                    borderRadius: 3,
                    margin: "24px auto 0",
                    background: "linear-gradient(90deg, #34d399 0%, #fbbf24 100%)",
                  }}
                />
              </div>
            </AbsoluteFill>
          </ParallaxLayer>
        )}

        {/* Curved Sky Bridge Header (86f+) */}
        {headerIn > 0.01 && (
          <ParallaxLayer depth={1.08}>
            <CenteredEditorialHeader
              kicker="Unique Geometry"
              title="A Dramatic Curve Across the Mountains"
              highlightText="Dramatic Curve"
              accentColor={STUDIO_THEME.colors.amberGold}
              opacity={headerIn}
            />
          </ParallaxLayer>
        )}
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 2: Live aerial panorama (langkawi-panorama.mp4) paired with
 * Rainforest / Mountains / Andaman Sea scenic landscape badges.
 */
export const RainforestPanoramaScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const items = [
    { label: "Ancient Rainforest", sub: "Lush tropical canopy below", color: "#10b981", start: 22 },
    { label: "Mountain Peaks", sub: "Perched atop Gunung Mat Cincang", color: "#fbbf24", start: 54 },
    { label: "Andaman Sea", sub: "Sweeping archipelago horizon", color: "#38bdf8", start: 86 },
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
            src={staticFile("videos/langkawi-panorama.mp4")}
            muted
            startFrom={0}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "blur(26px) brightness(0.4) saturate(1.2)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(110deg, rgba(7,17,33,0.72) 0%, rgba(7,17,33,0.92) 60%)",
            }}
          />
        </ParallaxLayer>

        <ParallaxLayer depth={1.0}>
          <div
            style={{
              position: "absolute",
              left: 120,
              top: 170,
              width: 520,
              height: 715,
              borderRadius: 28,
              overflow: "hidden",
              border: "2.5px solid rgba(52, 211, 153, 0.55)",
              boxShadow: "0 26px 68px rgba(2, 6, 23, 0.8)",
            }}
          >
            <OffthreadVideo
              src={staticFile("videos/langkawi-panorama.mp4")}
              muted
              startFrom={0}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>

          <div
            style={{
              position: "absolute",
              right: 120,
              top: 235,
              width: 1020,
              display: "flex",
              flexDirection: "column",
              gap: 26,
            }}
          >
            {items.map((it, idx) => {
              const p = spring({
                frame: frame - it.start,
                fps,
                config: { damping: 16, stiffness: 115 },
              });
              const active = frame >= it.start;
              return (
                <div
                  key={it.label}
                  style={{
                    opacity: active ? Math.max(0.3, p) : 0.25,
                    transform: `translateX(${(1 - Math.min(1, Math.max(0, p))) * 44}px)`,
                    display: "flex",
                    alignItems: "center",
                    gap: 26,
                    background: STUDIO_THEME.colors.slateCard,
                    border: `2px solid ${active ? it.color : "rgba(148,163,184,0.22)"}`,
                    borderRadius: 22,
                    padding: "26px 34px",
                  }}
                >
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 16,
                      backgroundColor: it.color,
                      color: "#071121",
                      fontSize: 28,
                      fontWeight: 900,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    0{idx + 1}
                  </div>
                  <div>
                    <div style={{ fontSize: 34, fontWeight: 900, color: "#ffffff" }}>
                      {it.label}
                    </div>
                    <div style={{ fontSize: 22, color: "#cbd5e1", marginTop: 4 }}>
                      {it.sub}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Pedestrian Skywalk"
            title="Panoramic Rainforest & Sea Views"
            highlightText="Rainforest & Sea"
            accentColor="#34d399"
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};
