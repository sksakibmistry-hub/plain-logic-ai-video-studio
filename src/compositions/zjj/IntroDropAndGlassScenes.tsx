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
  useAnimatedMetric,
} from "../../studio2d/primitives";
import { EASE_OUT_EXPO, STUDIO_THEME } from "../../studio2d/theme";

/**
 * Scene 1: Dramatic wide canyon glass-bridge intro (zjj-wide-glass.jpg).
 */
export const ZjjIntroScene: React.FC<{ title: string; duration: number }> = ({
  title,
  duration,
}) => {
  const frame = useCurrentFrame();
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
  const mistDrift = interpolate(frame, [0, duration], [-35, 35]);

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={10} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 0, y: 10, zoom: 1.04 },
          { frame: duration, x: 0, y: -10, zoom: 1.13 },
        ]}
      >
        <ParallaxLayer depth={0.55} baseScale={1.08}>
          <Img
            src={staticFile("images/zjj-wide-glass.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 48%",
              filter: "saturate(1.14) contrast(1.06)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(7,17,33,0.62) 0%, rgba(7,17,33,0.34) 50%, rgba(7,17,33,0.82) 100%)",
            }}
          />
        </ParallaxLayer>

        <ParallaxLayer depth={0.85}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <defs>
              <linearGradient id="zjj-mist" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0" />
                <stop offset="60%" stopColor="#bae6fd" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#071121" stopOpacity="0.72" />
              </linearGradient>
            </defs>
            <g transform={`translate(${mistDrift}, 0)`}>
              <ellipse cx="480" cy="840" rx="520" ry="120" fill="url(#zjj-mist)" />
              <ellipse cx="1440" cy="860" rx="580" ry="130" fill="url(#zjj-mist)" />
            </g>
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.1}>
          <AbsoluteFill
            style={{
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              paddingBottom: 60,
            }}
          >
            <div
              style={{
                opacity: titleReveal,
                transform: `translateY(${(1 - titleReveal) * 24}px)`,
                maxWidth: 1440,
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  padding: "8px 24px",
                  borderRadius: 999,
                  backgroundColor: "rgba(34, 211, 238, 0.2)",
                  border: "1.5px solid rgba(34, 211, 238, 0.6)",
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: "0.24em",
                  textTransform: "uppercase",
                  color: "#a5f3fc",
                  marginBottom: 20,
                }}
              >
                Hunan Province • China
              </div>
              <h1
                style={{
                  fontSize: 84,
                  fontWeight: 900,
                  color: "#ffffff",
                  margin: 0,
                  lineHeight: 1.06,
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
                  background: "linear-gradient(90deg, #22d3ee 0%, #fbbf24 100%)",
                }}
              />
            </div>
          </AbsoluteFill>
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 2: 300 m Canyon Floor Drop — Live glass-floor POV video (zjj-glass-walk.mp4)
 * paired with an animated 2D 300 m canyon depth gauge.
 */
export const CanyonDrop300Scene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const dropProgress = interpolate(frame, [20, 145], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const metersDrop = useAnimatedMetric(20, 145, 0, 300);

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 10, y: 8, zoom: 1.0 },
          { frame: duration, x: -10, y: -8, zoom: 1.06 },
        ]}
      >
        <ParallaxLayer depth={0.25} baseScale={1.1}>
          <OffthreadVideo
            src={staticFile("videos/zjj-glass-walk.mp4")}
            muted
            startFrom={30}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "blur(28px) brightness(0.38) saturate(1.25)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(110deg, rgba(7,17,33,0.78) 0%, rgba(7,17,33,0.92) 60%)",
            }}
          />
        </ParallaxLayer>

        <ParallaxLayer depth={1.0}>
          {/* Left: Real Glass-Walk POV Video looking straight through glass floor */}
          <div
            style={{
              position: "absolute",
              left: 120,
              top: 170,
              width: 520,
              height: 715,
              borderRadius: 28,
              overflow: "hidden",
              border: "2.5px solid rgba(34, 211, 238, 0.55)",
              boxShadow: "0 28px 70px rgba(2, 6, 23, 0.8)",
            }}
          >
            <OffthreadVideo
              src={staticFile("videos/zjj-glass-walk.mp4")}
              muted
              startFrom={30}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>

          {/* Right: 2D Canyon Cross-Section & 300 m Vertical Drop Gauge */}
          <div
            style={{
              position: "absolute",
              right: 120,
              top: 195,
              width: 1030,
              height: 675,
              borderRadius: 28,
              overflow: "hidden",
              border: "2px solid rgba(56, 189, 248, 0.4)",
              background: "rgba(7, 17, 33, 0.88)",
              boxShadow: "0 24px 60px rgba(2, 6, 23, 0.65)",
            }}
          >
            <svg width="1030" height="675" viewBox="0 0 1030 675" fill="none">
              <StudioSvgDefs prefix="zjj2" />
              <rect width="1030" height="675" fill="url(#zjj2-sky-day)" opacity="0.22" />
              <rect width="1030" height="675" fill="url(#zjj2-grid)" />

              {/* Left & Right Canyon Cliff Walls */}
              <path d="M 0 115 L 185 115 L 250 380 L 320 600 L 0 675 Z" fill="url(#zjj2-hill-warm)" />
              <path d="M 1030 115 L 845 115 L 780 380 L 710 600 L 1030 675 Z" fill="url(#zjj2-hill-mid)" />
              {/* Canyon Floor & River */}
              <path d="M 210 615 Q 515 645, 820 615 L 1030 675 L 0 675 Z" fill="#064e3b" />
              <ellipse cx="515" cy="635" rx="140" ry="18" fill="url(#zjj2-river)" />

              {/* Transparent Glass Bridge Deck at y=132 */}
              <rect x="170" y="124" width="690" height="16" rx="4" fill="#a5f3fc" opacity="0.88" stroke="#ffffff" strokeWidth="2" />
              {/* Tiny silhouetted walker on top of glass deck */}
              <g transform="translate(465, 100)">
                <circle cx="0" cy="-6" r="6" fill="#fbbf24" />
                <line x1="0" y1="0" x2="0" y2="20" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
              </g>

              {/* Dotted Sightline cone from walker straight down through glass */}
              <polygon
                points="450,140 480,140 600,620 330,620"
                fill="rgba(34, 211, 238, 0.14)"
                opacity={dropProgress}
              />

              {/* Animated Vertical 300 m Drop Ruler */}
              <line
                x1="515"
                y1="142"
                x2="515"
                y2={142 + 475 * dropProgress}
                stroke="#fbbf24"
                strokeWidth="5"
                strokeDasharray="10 8"
                filter="url(#zjj2-glow)"
              />
              <circle cx="515" cy="142" r="7" fill="#fbbf24" />
              <circle cx="515" cy={142 + 475 * dropProgress} r="7" fill="#fbbf24" />

              {/* 300 m Floating Readout */}
              <g transform="translate(555, 315)">
                <rect
                  width="310"
                  height="96"
                  rx="18"
                  fill="rgba(7, 17, 33, 0.94)"
                  stroke="#fbbf24"
                  strokeWidth="2.5"
                />
                <text x="155" y="34" textAnchor="middle" fill="#fde68a" fontSize="14" fontWeight="800" letterSpacing="0.16em">
                  HEIGHT ABOVE CANYON
                </text>
                <text x="155" y="76" textAnchor="middle" fill="#ffffff" fontSize="42" fontWeight="900">
                  ~{metersDrop} m
                </text>
              </g>
            </svg>
          </div>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Vertigo-Inducing View"
            title="300 Metres Above the Canyon Floor"
            highlightText="300 Metres"
            accentColor="#22d3ee"
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 3: Bird's-eye canyon reveal (zjj-aerial-gorge.jpg) + animated
 * multi-layer Transparent Glass Deck engineering breakdown.
 */
export const GlassDeckAttractionScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const layersPop = spring({
    frame: frame - 85,
    fps,
    config: { damping: 16, stiffness: 110 },
  });
  const photoZoom = interpolate(frame, [0, duration], [1.0, 1.1]);
  const glintX = interpolate(frame, [100, 260], [-180, 920], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: -10, y: 8, zoom: 1.02 },
          { frame: duration, x: 10, y: -8, zoom: 1.07 },
        ]}
      >
        <ParallaxLayer depth={0.28} baseScale={1.12}>
          <Img
            src={staticFile("images/zjj-aerial-gorge.jpg")}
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
                "linear-gradient(120deg, rgba(7,17,33,0.72) 0%, rgba(7,17,33,0.92) 60%)",
            }}
          />
        </ParallaxLayer>

        <ParallaxLayer depth={1.0}>
          {/* Left: Dramatic Bird's-Eye Photo Spanning the Gorge */}
          <div
            style={{
              position: "absolute",
              left: 120,
              top: 170,
              width: 530,
              height: 715,
              borderRadius: 28,
              overflow: "hidden",
              border: "2.5px solid rgba(56, 189, 248, 0.5)",
              boxShadow: "0 26px 68px rgba(2, 6, 23, 0.8)",
            }}
          >
            <Img
              src={staticFile("images/zjj-aerial-gorge.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `scale(${photoZoom})`,
              }}
            />
          </div>

          {/* Right: 2D Layered Laminated Glass Panel Cutaway */}
          <div
            style={{
              position: "absolute",
              right: 120,
              top: 195,
              width: 1020,
              height: 675,
              borderRadius: 28,
              overflow: "hidden",
              border: "2px solid rgba(34, 211, 238, 0.45)",
              background: "rgba(7, 17, 33, 0.88)",
              boxShadow: "0 24px 60px rgba(2, 6, 23, 0.65)",
            }}
          >
            <svg width="1020" height="675" viewBox="0 0 1020 675" fill="none">
              <StudioSvgDefs prefix="zjj3" />
              <rect width="1020" height="675" fill="url(#zjj3-grid)" />

              {/* Canyon cliff backdrop seen through glass */}
              <path d="M 80 675 L 250 420 L 430 560 L 660 390 L 890 540 L 960 675 Z" fill="#065f46" opacity="0.55" />

              {/* Exploded 3-layer Tempered Laminated Glass Deck */}
              <g opacity={Math.max(0.4, layersPop)}>
                {[0, 1, 2].map((layerIdx) => {
                  const yOff = 230 + layerIdx * 48 * layersPop;
                  return (
                    <g key={layerIdx} transform={`translate(0, ${yOff})`}>
                      <polygon
                        points="210,40 810,40 740,120 140,120"
                        fill={layerIdx === 1 ? "rgba(251,191,36,0.22)" : "rgba(103, 232, 249, 0.28)"}
                        stroke={layerIdx === 1 ? "#fbbf24" : "#67e8f9"}
                        strokeWidth="2.5"
                      />
                    </g>
                  );
                })}
                {/* Specular glass glint sweep */}
                <line
                  x1={glintX}
                  y1="250"
                  x2={glintX + 70}
                  y2="460"
                  stroke="#ffffff"
                  strokeWidth="12"
                  opacity="0.22"
                />
              </g>

              <SvgCalloutPin
                startFrame={95}
                targetX={520}
                targetY={295}
                elbowX={640}
                elbowY={195}
                boxX={655}
                boxY={168}
                boxWidth={315}
                label="TRIPLE-LAYER GLASS"
                sublabel="Crystal-clear laminated deck"
                accent="#22d3ee"
              />
              <SvgCalloutPin
                startFrame={155}
                targetX={440}
                targetY={470}
                elbowX={320}
                elbowY={535}
                boxX={75}
                boxY={508}
                boxWidth={235}
                label="CANYON VIEW"
                sublabel="Direct sightline below"
                accent="#fbbf24"
              />
            </svg>
          </div>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Major Tourist Attraction"
            title="Transparent Glass Deck Views"
            highlightText="Transparent Glass"
            accentColor={STUDIO_THEME.colors.electricCyan}
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};
