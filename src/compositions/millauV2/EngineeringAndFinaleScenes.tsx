import React from "react";
import {
  AbsoluteFill,
  Img,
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
import { SvgCalloutPin, useAnimatedMetric } from "../../studio2d/primitives";
import { EASE_OUT_EXPO, STUDIO_THEME } from "../../studio2d/theme";

const PIER_X = [240, 480, 720, 960, 1200, 1440, 1680];
const PIER_BASE_Y = [650, 745, 815, 845, 810, 735, 640];
const DECK_Y = 470;
const PYLON_TOP_Y = [275, 255, 235, 215, 235, 255, 275];

/**
 * Scene 4: Iris reveal into high-res aerial Millau Valley photo + sweeping vector highlight.
 */
export const ViaductRevealScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({
    frame: frame - 14,
    fps,
    config: { damping: 16, stiffness: 110 },
  });
  const horizonSweep = interpolate(frame, [16, 75], [0, 1920], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneTransitionShell
      durationInFrames={duration}
      entrance="iris"
      fadeInFrames={22}
      fadeOutFrames={14}
    >
      <CameraStage
        keyframes={[
          { frame: 0, x: 25, y: 12, zoom: 1.04 },
          { frame: duration, x: -20, y: -12, zoom: 1.12 },
        ]}
      >
        <ParallaxLayer depth={0.75} baseScale={1.08}>
          <Img
            src={staticFile("images/millau-v2-aerial-valley.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 48%",
              filter: "saturate(1.12) contrast(1.06)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(7,17,33,0.45) 0%, rgba(7,17,33,0.12) 45%, rgba(7,17,33,0.72) 100%)",
            }}
          />
        </ParallaxLayer>

        {/* Animated blueprint horizon sweep */}
        <ParallaxLayer depth={1.0}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <line
              x1="0"
              y1="440"
              x2={horizonSweep}
              y2="590"
              stroke="#38bdf8"
              strokeWidth="3"
              strokeDasharray="10 8"
              opacity="0.7"
            />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.1}>
          <div
            style={{
              position: "absolute",
              top: 76,
              left: 96,
              opacity: cardPop,
              transform: `translateY(${(1 - cardPop) * 20}px)`,
              background: STUDIO_THEME.colors.slateCard,
              border: "1.5px solid rgba(56, 189, 248, 0.45)",
              borderRadius: 18,
              padding: "22px 32px",
              maxWidth: 660,
              boxShadow: "0 20px 50px rgba(2, 6, 23, 0.55)",
            }}
          >
            <div
              style={{
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: STUDIO_THEME.colors.skyBlue,
              }}
            >
              The Engineering Breakthrough
            </div>
            <h2
              style={{
                fontSize: 46,
                fontWeight: 900,
                color: "#ffffff",
                margin: "8px 0 0",
                lineHeight: 1.15,
              }}
            >
              Spanning High Above the Tarn Valley
            </h2>
          </div>
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 5: Colourful layered 2D Tarn Valley anatomy construction
 * (7 concrete piers -> continuous steel deck -> 7 steel pylons -> diagonal cables).
 */
export const StructuralAnatomyScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();

  const piersProgress = interpolate(frame, [8, 92], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const deckProgress = interpolate(frame, [82, 152], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pylonsProgress = interpolate(frame, [156, 235], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cablesProgress = interpolate(frame, [215, 310], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cloudDrift = interpolate(frame, [0, duration], [-60, 70]);
  const carTravel = interpolate(frame, [130, duration], [80, 1840], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 35, y: 20, zoom: 1.03 },
          { frame: 150, x: 0, y: 0, zoom: 1.0 },
          { frame: duration, x: -30, y: -18, zoom: 1.07 },
        ]}
      >
        {/* Depth 0.2: Vibrant sky & drifting vector clouds */}
        <ParallaxLayer depth={0.2} baseScale={1.08}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="s5" />
            <rect width="1920" height="1080" fill="url(#s5-sky-day)" />
            <circle cx="1550" cy="180" r="120" fill="#fef08a" opacity="0.28" />
            <g transform={`translate(${cloudDrift}, 0)`} opacity="0.35">
              <ellipse cx="420" cy="210" rx="180" ry="38" fill="#ffffff" />
              <ellipse cx="510" cy="195" rx="130" ry="30" fill="#ffffff" />
              <ellipse cx="1280" cy="260" rx="220" ry="42" fill="#ffffff" />
            </g>
          </svg>
        </ParallaxLayer>

        {/* Depth 0.45: Far blue plateau ridges */}
        <ParallaxLayer depth={0.45} baseScale={1.06}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="s5f" />
            <path
              d="M -60 560 L 340 480 L 720 545 L 1140 465 L 1540 530 L 1980 455 L 1980 1080 L -60 1080 Z"
              fill="url(#s5f-hill-far)"
              opacity="0.82"
            />
          </svg>
        </ParallaxLayer>

        {/* Depth 0.75: Sunlit Tarn Valley hills & shimmering river */}
        <ParallaxLayer depth={0.75} baseScale={1.04}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="s5m" />
            <path
              d="M -60 540 Q 460 800, 960 855 Q 1460 800, 1980 530 L 1980 1080 L -60 1080 Z"
              fill="url(#s5m-hill-warm)"
            />
            <path
              d="M -60 660 Q 460 870, 960 890 Q 1460 870, 1980 650 L 1980 1080 L -60 1080 Z"
              fill="url(#s5m-hill-mid)"
            />
            {/* Tarn River curving under center span */}
            <path
              d="M 850 845 Q 980 875, 920 960 Q 860 1025, 1080 1080 L 1220 1080 Q 1030 1015, 1070 950 Q 1120 875, 1005 840 Z"
              fill="url(#s5m-river)"
            />
          </svg>
        </ParallaxLayer>

        {/* Depth 1.0: Hero 2D Layered Bridge Construction */}
        <ParallaxLayer depth={1.0}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="s5h" />

            {/* 7 Concrete Piers with dual-face sunlit/shadow shading */}
            <g filter="url(#s5h-shadow)">
              {PIER_X.map((x, idx) => {
                const delay = idx * 0.08;
                const localP = interpolate(
                  piersProgress,
                  [delay, Math.min(1, delay + 0.45)],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                );
                const baseY = PIER_BASE_Y[idx];
                const topY = baseY - (baseY - DECK_Y) * localP;
                return (
                  <g key={`pier-${x}`}>
                    {/* Left sunlit face */}
                    <polygon
                      points={`${x - 20},${baseY} ${x},${baseY} ${x},${topY} ${x - 13},${topY}`}
                      fill="url(#s5h-concrete-light)"
                    />
                    {/* Right shadow face */}
                    <polygon
                      points={`${x},${baseY} ${x + 20},${baseY} ${x + 13},${topY} ${x},${topY}`}
                      fill="url(#s5h-concrete-shadow)"
                    />
                    {/* Pier index badge */}
                    <circle cx={x} cy={baseY + 26} r="17" fill="#071121" stroke="#38bdf8" strokeWidth="2" opacity={localP} />
                    <text
                      x={x}
                      y={baseY + 32}
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="14"
                      fontWeight="800"
                      opacity={localP}
                    >
                      P{idx + 1}
                    </text>
                  </g>
                );
              })}
            </g>

            {/* Continuous Steel Deck */}
            <g filter="url(#s5h-shadow)">
              <rect
                x="70"
                y={DECK_Y - 14}
                width={1780 * deckProgress}
                height="18"
                rx="4"
                fill="url(#s5h-steel-deck)"
              />
              {/* Bright metallic top rim highlight */}
              <rect
                x="70"
                y={DECK_Y - 14}
                width={1780 * deckProgress}
                height="3.5"
                fill="#f8fafc"
                opacity="0.9"
              />
            </g>

            {/* Animated tiny vehicles gliding across finished deck */}
            {deckProgress > 0.8 && (
              <g>
                <rect x={carTravel} y={DECK_Y - 22} width="26" height="8" rx="3" fill="#fbbf24" />
                <rect x={1920 - carTravel} y={DECK_Y - 22} width="22" height="8" rx="3" fill="#38bdf8" />
              </g>
            )}

            {/* Diagonal Stay Cables (10 per mast) */}
            {PIER_X.map((x, idx) => {
              const pylonTop = PYLON_TOP_Y[idx];
              return [-95, -72, -50, -30, -14, 14, 30, 50, 72, 95].map((dx, cIdx) => {
                const targetX = x + dx;
                const startY = pylonTop + 16 + Math.abs(cIdx - 4.5) * 11;
                const len = Math.hypot(targetX - x, DECK_Y - 14 - startY);
                const offset = interpolate(cablesProgress, [0, 1], [len, 0]);
                return (
                  <line
                    key={`c-${idx}-${dx}`}
                    x1={x}
                    y1={startY}
                    x2={targetX}
                    y2={DECK_Y - 14}
                    stroke="#e0f2fe"
                    strokeWidth="2.4"
                    strokeDasharray={len}
                    strokeDashoffset={offset}
                  />
                );
              });
            })}

            {/* 7 Tapered Steel Pylons */}
            {PIER_X.map((x, idx) => {
              const topY =
                DECK_Y - 14 - (DECK_Y - 14 - PYLON_TOP_Y[idx]) * pylonsProgress;
              return (
                <g key={`pylon-${x}`} opacity={pylonsProgress}>
                  <polygon
                    points={`${x - 11},${DECK_Y - 14} ${x},${DECK_Y - 14} ${x},${topY} ${x - 3},${topY}`}
                    fill="url(#s5h-steel-pylon)"
                  />
                  <polygon
                    points={`${x},${DECK_Y - 14} ${x + 11},${DECK_Y - 14} ${x + 3},${topY} ${x},${topY}`}
                    fill="#64748b"
                  />
                  <circle cx={x} cy={topY} r="4" fill="#38bdf8" />
                </g>
              );
            })}
          </svg>
        </ParallaxLayer>

        {/* Depth 1.1: Foreground Step Pills & Header */}
        <ParallaxLayer depth={1.1}>
          <div
            style={{
              position: "absolute",
              top: 64,
              left: 96,
              right: 96,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div
              style={{
                background: STUDIO_THEME.colors.slateCard,
                border: "1.5px solid rgba(56, 189, 248, 0.35)",
                borderRadius: 16,
                padding: "16px 26px",
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.2em",
                  color: STUDIO_THEME.colors.skyBlue,
                  textTransform: "uppercase",
                }}
              >
                Structural Anatomy
              </div>
              <div style={{ fontSize: 34, fontWeight: 900, color: "#ffffff", marginTop: 4 }}>
                Built in Four Coordinated Layers
              </div>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              {[
                { label: "7 Concrete Piers", active: piersProgress > 0.2 },
                { label: "Steel Deck", active: deckProgress > 0.2 },
                { label: "7 Steel Pylons", active: pylonsProgress > 0.2 },
                { label: "Diagonal Cables", active: cablesProgress > 0.2 },
              ].map((pill) => (
                <div
                  key={pill.label}
                  style={{
                    padding: "12px 18px",
                    borderRadius: 12,
                    background: pill.active
                      ? "rgba(14, 165, 233, 0.9)"
                      : "rgba(15, 23, 42, 0.72)",
                    border: pill.active
                      ? "2px solid #bae6fd"
                      : "1.5px solid rgba(148, 163, 184, 0.35)",
                    color: "#ffffff",
                    fontSize: 17,
                    fontWeight: 700,
                  }}
                >
                  {pill.label}
                </div>
              ))}
            </div>
          </div>
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 6: Close-up 2D engineering diagram showing cable-stayed tension & compression forces.
 */
export const CableStayedForceScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const dashFlow = -(frame * 4.5);

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 0, y: 12, zoom: 1.0 },
          { frame: duration, x: 0, y: -14, zoom: 1.08 },
        ]}
      >
        <ParallaxLayer depth={0.25} baseScale={1.06}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="s6" />
            <rect width="1920" height="1080" fill="url(#s6-sky-dusk)" />
            <rect width="1920" height="1080" fill="url(#s6-grid)" />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.0}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="s6h" />

            {/* Valley bedrock base */}
            <path d="M 0 885 Q 960 855, 1920 885 L 1920 1080 L 0 1080 Z" fill="#06281e" />

            {/* Hero Center Concrete Pier */}
            <g filter="url(#s6h-shadow)">
              <polygon points="905,890 960,890 960,575 922,575" fill="url(#s6h-concrete-light)" />
              <polygon points="960,890 1015,890 998,575 960,575" fill="url(#s6h-concrete-shadow)" />

              {/* Steel Deck */}
              <rect x="180" y="550" width="1560" height="28" rx="6" fill="url(#s6h-steel-deck)" />

              {/* Hero Steel Pylon */}
              <polygon points="932,550 960,550 960,130 950,130" fill="url(#s6h-steel-pylon)" />
              <polygon points="960,550 988,550 970,130 960,130" fill="#64748b" />
            </g>

            {/* Diagonal Stay Cables with animated cyan tension flow */}
            {[-540, -450, -360, -270, -180, -90, 90, 180, 270, 360, 450, 540].map(
              (dx, i) => {
                const startY = 170 + Math.abs(i - 5.5) * 26;
                const endX = 960 + dx;
                return (
                  <g key={dx}>
                    <line
                      x1="960"
                      y1={startY}
                      x2={endX}
                      y2="550"
                      stroke="#bae6fd"
                      strokeWidth="4"
                    />
                    <line
                      x1={endX}
                      y1="550"
                      x2="960"
                      y2={startY}
                      stroke="#22d3ee"
                      strokeWidth="4"
                      strokeDasharray="16 26"
                      strokeDashoffset={dashFlow}
                      filter="url(#s6h-glow)"
                    />
                  </g>
                );
              }
            )}

            {/* Downward compression flow along pylon & pier */}
            <line
              x1="960"
              y1="210"
              x2="960"
              y2="865"
              stroke="#fbbf24"
              strokeWidth="6"
              strokeDasharray="18 22"
              strokeDashoffset={dashFlow}
              filter="url(#s6h-glow)"
            />

            {/* Callout Pins */}
            <SvgCalloutPin
              startFrame={10}
              targetX={670}
              targetY={405}
              elbowX={570}
              elbowY={295}
              boxX={270}
              boxY={268}
              boxWidth={290}
              label="TENSION CABLES"
              sublabel="Carry roadway load up to pylon"
              accent="#22d3ee"
            />
            <SvgCalloutPin
              startFrame={22}
              targetX={960}
              targetY={300}
              elbowX={1135}
              elbowY={220}
              boxX={1145}
              boxY={194}
              boxWidth={305}
              label="COMPRESSION PYLON"
              sublabel="Transfers weight into concrete pier"
              accent="#fbbf24"
            />
            <SvgCalloutPin
              startFrame={34}
              targetX={960}
              targetY={740}
              elbowX={1135}
              elbowY={700}
              boxX={1145}
              boxY={674}
              boxWidth={290}
              label="CONCRETE PIER"
              sublabel="Anchored deep into valley floor"
              accent="#38bdf8"
            />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.1}>
          <div
            style={{
              position: "absolute",
              top: 66,
              left: 96,
              background: STUDIO_THEME.colors.slateCard,
              border: "1.5px solid rgba(34, 211, 238, 0.5)",
              borderRadius: 16,
              padding: "16px 28px",
            }}
          >
            <div
              style={{
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: "0.2em",
                color: STUDIO_THEME.colors.electricCyan,
                textTransform: "uppercase",
              }}
            >
              Engineering Principle
            </div>
            <div style={{ fontSize: 40, fontWeight: 900, color: "#ffffff", marginTop: 4 }}>
              Cable-Stayed Bridge
            </div>
          </div>
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 7: Panoramic aerial finale (millau-v2-panoramic.jpg) with animated dimensions.
 */
export const PanoramicFinaleScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const spanDraw = interpolate(frame, [16, 120], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heightReveal = interpolate(frame, [105, 165], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lengthNum = useAnimatedMetric(16, 120, 0, 2460);
  const mastNum = useAnimatedMetric(105, 165, 0, 343);

  const arcLen = 1820;
  const arcOffset = interpolate(spanDraw, [0, 1], [arcLen, 0]);

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={16} fadeOutFrames={18}>
      <CameraStage
        keyframes={[
          { frame: 0, x: -24, y: 12, zoom: 1.1 },
          { frame: duration, x: 16, y: -10, zoom: 1.02 },
        ]}
      >
        <ParallaxLayer depth={0.7} baseScale={1.06}>
          <Img
            src={staticFile("images/millau-v2-panoramic.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 45%",
              filter: "saturate(1.15) contrast(1.06)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(7,17,33,0.48) 0%, rgba(7,17,33,0.14) 45%, rgba(7,17,33,0.78) 100%)",
            }}
          />
        </ParallaxLayer>

        {/* Animated 2D Dimension Overlay tracing the real bridge curve */}
        <ParallaxLayer depth={1.0}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="s7" />
            {/* Span length arc along viaduct deck in panoramic photo */}
            <path
              d="M 40 612 Q 720 465, 1745 148"
              stroke="#38bdf8"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={arcLen}
              strokeDashoffset={arcOffset}
              filter="url(#s7-glow)"
            />

            {/* Vertical 343m ruler aligned to foreground tallest mast */}
            <g opacity={heightReveal}>
              <line
                x1="418"
                y1="262"
                x2="418"
                y2="940"
                stroke="#fbbf24"
                strokeWidth="4.5"
                strokeDasharray="10 8"
                filter="url(#s7-glow)"
              />
              <circle cx="418" cy="262" r="7" fill="#fbbf24" />
              <circle cx="418" cy="940" r="7" fill="#fbbf24" />
            </g>
          </svg>
        </ParallaxLayer>

        {/* Documentary Dimension Cards */}
        <ParallaxLayer depth={1.1}>
          <div
            style={{
              position: "absolute",
              top: 72,
              left: 96,
              display: "flex",
              gap: 24,
            }}
          >
            <div
              style={{
                background: STUDIO_THEME.colors.slateCard,
                border: "1.5px solid rgba(56, 189, 248, 0.55)",
                borderRadius: 18,
                padding: "20px 30px",
                boxShadow: "0 18px 44px rgba(2, 6, 23, 0.55)",
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.18em",
                  color: STUDIO_THEME.colors.skyBlue,
                  textTransform: "uppercase",
                }}
              >
                Total Bridge Length
              </div>
              <div style={{ fontSize: 54, fontWeight: 900, color: "#ffffff", marginTop: 4 }}>
                {lengthNum.toLocaleString("en-US")} m
              </div>
            </div>

            <div
              style={{
                opacity: heightReveal,
                background: STUDIO_THEME.colors.slateCard,
                border: "1.5px solid rgba(251, 191, 36, 0.6)",
                borderRadius: 18,
                padding: "20px 30px",
                boxShadow: "0 18px 44px rgba(2, 6, 23, 0.55)",
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.18em",
                  color: STUDIO_THEME.colors.amberGold,
                  textTransform: "uppercase",
                }}
              >
                Tallest Mast Height
              </div>
              <div style={{ fontSize: 54, fontWeight: 900, color: "#ffffff", marginTop: 4 }}>
                {mastNum} m
              </div>
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              top: 76,
              right: 96,
              padding: "12px 22px",
              borderRadius: 999,
              background: "rgba(7, 17, 33, 0.85)",
              border: "1.5px solid rgba(148, 163, 184, 0.35)",
              color: "#e2e8f0",
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: "0.22em",
            }}
          >
            PLAIN LOGIC
          </div>
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};
