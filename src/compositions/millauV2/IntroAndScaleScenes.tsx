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
import { useAnimatedMetric } from "../../studio2d/primitives";
import { EASE_OUT_EXPO, STUDIO_THEME } from "../../studio2d/theme";

/**
 * Scene 1: Atmospheric twilight intro with layered mist wisps and golden-hour photo.
 */
export const IntroMistScene: React.FC<{ title: string; duration: number }> = ({
  title,
  duration,
}) => {
  const frame = useCurrentFrame();
  const titleReveal = interpolate(frame, [4, 24], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineWidth = interpolate(frame, [10, 40], [0, 300], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mistDrift = interpolate(frame, [0, duration], [-40, 45]);

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={10} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: -16, y: 8, zoom: 1.04 },
          { frame: duration, x: 12, y: -8, zoom: 1.13 },
        ]}
      >
        {/* Depth 0.35: Golden-hour atmospheric photo backdrop */}
        <ParallaxLayer depth={0.45} baseScale={1.08}>
          <Img
            src={staticFile("images/millau-v2-mist.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "52% 45%",
              filter: "saturate(1.18) contrast(1.06)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(7,17,33,0.62) 0%, rgba(15,34,61,0.42) 48%, rgba(7,17,33,0.82) 100%)",
            }}
          />
        </ParallaxLayer>

        {/* Depth 0.85: Drifting 2D valley mist layer */}
        <ParallaxLayer depth={0.85}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <defs>
              <linearGradient id="intro-mist-g" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0" />
                <stop offset="55%" stopColor="#e0f2fe" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#071121" stopOpacity="0.7" />
              </linearGradient>
            </defs>
            <g transform={`translate(${mistDrift}, 0)`}>
              <ellipse cx="420" cy="830" rx="520" ry="110" fill="url(#intro-mist-g)" />
              <ellipse cx="1380" cy="860" rx="640" ry="130" fill="url(#intro-mist-g)" />
            </g>
          </svg>
        </ParallaxLayer>

        {/* Depth 1.15: Foreground documentary title card */}
        <ParallaxLayer depth={1.15}>
          <AbsoluteFill
            style={{
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <div
              style={{
                opacity: titleReveal,
                transform: `translateY(${(1 - titleReveal) * 26}px)`,
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  padding: "8px 22px",
                  borderRadius: 999,
                  backgroundColor: "rgba(14, 165, 233, 0.18)",
                  border: "1.5px solid rgba(56, 189, 248, 0.55)",
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: "0.24em",
                  textTransform: "uppercase",
                  color: "#7dd3fc",
                  marginBottom: 20,
                }}
              >
                Aveyron • Southern France
              </div>
              <h1
                style={{
                  fontSize: 96,
                  fontWeight: 900,
                  color: "#ffffff",
                  margin: 0,
                  letterSpacing: "-0.03em",
                  textShadow: "0 14px 40px rgba(2, 6, 23, 0.7)",
                }}
              >
                {title}
              </h1>
              <div
                style={{
                  width: lineWidth,
                  height: 5,
                  borderRadius: 3,
                  margin: "24px auto 0",
                  background: "linear-gradient(90deg, #38bdf8 0%, #fbbf24 100%)",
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
 * Scene 2: Colourful layered 2D height comparison (343m Millau mast vs 330m Eiffel Tower).
 */
export const HeightComparisonScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const eiffelGrow = spring({
    frame: frame - 8,
    fps,
    config: { damping: 18, stiffness: 88 },
  });
  const millauGrow = spring({
    frame: frame - 26,
    fps,
    config: { damping: 18, stiffness: 80 },
  });
  const badgePop = spring({
    frame: frame - 125,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const metersCount = useAnimatedMetric(26, 102, 0, 343);
  const eiffelCount = useAnimatedMetric(10, 76, 0, 330);

  const groundY = 820;
  const maxPx = 560; // 350m scale
  const eiffelHeight = (330 / 350) * maxPx * eiffelGrow;
  const millauHeight = (343 / 350) * maxPx * millauGrow;
  const eiffelTopY = groundY - eiffelHeight;
  const millauTopY = groundY - millauHeight;

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 0, y: 24, zoom: 1.0 },
          { frame: 115, x: -10, y: -12, zoom: 1.05 },
          { frame: duration, x: -24, y: -32, zoom: 1.1 },
        ]}
      >
        {/* Depth 0.2: Atmospheric sky & grid */}
        <ParallaxLayer depth={0.2} baseScale={1.06}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="s2" />
            <rect width="1920" height="1080" fill="url(#s2-sky-dusk)" />
            <rect width="1920" height="1080" fill="url(#s2-grid)" />
            <circle cx="1520" cy="240" r="240" fill="#fbbf24" opacity="0.12" />
          </svg>
        </ParallaxLayer>

        {/* Depth 0.45: Distant layered mountain silhouettes */}
        <ParallaxLayer depth={0.45} baseScale={1.06}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="s2m" />
            <path
              d="M -60 760 L 260 620 L 580 710 L 940 590 L 1320 690 L 1660 600 L 1980 730 L 1980 1080 L -60 1080 Z"
              fill="url(#s2m-hill-far)"
              opacity="0.72"
            />
            <path
              d="M -60 830 Q 420 770, 960 820 T 1980 800 L 1980 1080 L -60 1080 Z"
              fill="url(#s2m-hill-mid)"
              opacity="0.92"
            />
          </svg>
        </ParallaxLayer>

        {/* Depth 1.0: Elevation stage — Eiffel Tower vs Millau Pier & Mast */}
        <ParallaxLayer depth={1.0}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="s2hero" />

            {/* Elevation reference lines (100m, 200m, 330m, 343m) */}
            {[100, 200, 300].map((m) => {
              const y = groundY - (m / 350) * maxPx;
              return (
                <g key={m} opacity="0.35">
                  <line
                    x1="200"
                    y1={y}
                    x2="1720"
                    y2={y}
                    stroke="#93c5fd"
                    strokeWidth="1.5"
                    strokeDasharray="8 10"
                  />
                  <text
                    x="145"
                    y={y + 6}
                    fill="#bae6fd"
                    fontSize="18"
                    fontWeight="700"
                  >
                    {m}m
                  </text>
                </g>
              );
            })}

            {/* Ground datum */}
            <rect x="0" y={groundY} width="1920" height="260" fill="#06281e" />
            <line x1="180" y1={groundY} x2="1740" y2={groundY} stroke="#38bdf8" strokeWidth="3" />

            {/* EIFFEL TOWER (left at x=780) */}
            <g filter="url(#s2hero-shadow)">
              <path
                d={`M 685 ${groundY} Q 748 ${groundY - eiffelHeight * 0.45} 770 ${eiffelTopY + 26} L 777 ${eiffelTopY} L 783 ${eiffelTopY} L 790 ${eiffelTopY + 26} Q 812 ${groundY - eiffelHeight * 0.45} 875 ${groundY} L 832 ${groundY} Q 802 ${groundY - eiffelHeight * 0.14} 780 ${groundY - eiffelHeight * 0.14} Q 758 ${groundY - eiffelHeight * 0.14} 728 ${groundY} Z`}
                fill="url(#s2hero-eiffel-gold)"
              />
              {/* Tower observation decks */}
              <rect
                x="728"
                y={groundY - eiffelHeight * 0.24}
                width="104"
                height="12"
                rx="3"
                fill="#fef3c7"
                opacity={eiffelGrow}
              />
              <rect
                x="748"
                y={groundY - eiffelHeight * 0.48}
                width="64"
                height="10"
                rx="3"
                fill="#fef3c7"
                opacity={eiffelGrow}
              />
              <circle
                cx="780"
                cy={eiffelTopY}
                r="6"
                fill="#fde68a"
                opacity={eiffelGrow}
              />
            </g>

            {/* Eiffel height badge */}
            <g opacity={eiffelGrow}>
              <rect
                x="675"
                y={eiffelTopY - 68}
                width="210"
                height="52"
                rx="12"
                fill="rgba(7, 17, 33, 0.88)"
                stroke="#fbbf24"
                strokeWidth="2"
              />
              <text
                x="780"
                y={eiffelTopY - 44}
                textAnchor="middle"
                fill="#fcd34d"
                fontSize="14"
                fontWeight="700"
                letterSpacing="0.08em"
              >
                EIFFEL TOWER
              </text>
              <text
                x="780"
                y={eiffelTopY - 24}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="20"
                fontWeight="800"
              >
                {eiffelCount} m
              </text>
            </g>

            {/* MILLAU VIADUCT PIER + DECK + MAST (right at x=1310) */}
            <g filter="url(#s2hero-shadow)">
              {/* Concrete pier (base to deck at ~255m) */}
              {(() => {
                const deckRatio = 255 / 343;
                const deckY = groundY - millauHeight * deckRatio;
                return (
                  <>
                    {/* Left sunlit pier face */}
                    <polygon
                      points={`1274,${groundY} 1310,${groundY} 1310,${deckY} 1288,${deckY}`}
                      fill="url(#s2hero-concrete-light)"
                    />
                    {/* Right shadowed pier face for 3D depth illusion */}
                    <polygon
                      points={`1310,${groundY} 1346,${groundY} 1332,${deckY} 1310,${deckY}`}
                      fill="url(#s2hero-concrete-shadow)"
                    />
                    {/* Steel bridge deck section */}
                    <rect
                      x="1100"
                      y={deckY - 16}
                      width={420 * millauGrow}
                      height="18"
                      rx="4"
                      fill="url(#s2hero-steel-deck)"
                    />
                    {/* Stay cables fanning from mast */}
                    {[-165, -135, -105, -75, -45, 45, 75, 105, 135, 165].map((dx, i) => (
                      <line
                        key={dx}
                        x1="1310"
                        y1={millauTopY + 26 + Math.abs(i - 4.5) * 9}
                        x2={1310 + dx * millauGrow}
                        y2={deckY - 16}
                        stroke="#7dd3fc"
                        strokeWidth="2.4"
                        opacity={millauGrow * 0.9}
                      />
                    ))}
                    {/* Tapered steel mast */}
                    <polygon
                      points={`1294,${deckY - 16} 1310,${deckY - 16} 1310,${millauTopY} 1304,${millauTopY}`}
                      fill="url(#s2hero-steel-pylon)"
                    />
                    <polygon
                      points={`1310,${deckY - 16} 1326,${deckY - 16} 1316,${millauTopY} 1310,${millauTopY}`}
                      fill="#94a3b8"
                    />
                    <circle
                      cx="1310"
                      cy={millauTopY}
                      r="7"
                      fill="#38bdf8"
                      filter="url(#s2hero-glow)"
                      opacity={millauGrow}
                    />
                  </>
                );
              })()}
            </g>

            {/* Eiffel vs Millau laser datum line */}
            {badgePop > 0.02 && (
              <g opacity={badgePop}>
                <line
                  x1="780"
                  y1={eiffelTopY}
                  x2="1310"
                  y2={eiffelTopY}
                  stroke="#fbbf24"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                />
                <line
                  x1="1380"
                  y1={millauTopY}
                  x2="1380"
                  y2={eiffelTopY}
                  stroke="#22d3ee"
                  strokeWidth="4"
                />
                <rect
                  x="1400"
                  y={millauTopY - 14}
                  width="225"
                  height="54"
                  rx="12"
                  fill="rgba(8, 47, 73, 0.94)"
                  stroke="#22d3ee"
                  strokeWidth="2.5"
                />
                <text
                  x="1512"
                  y={millauTopY + 11}
                  textAnchor="middle"
                  fill="#67e8f9"
                  fontSize="16"
                  fontWeight="800"
                  letterSpacing="0.06em"
                >
                  +13 METRES TALLER
                </text>
                <text
                  x="1512"
                  y={millauTopY + 31}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="14"
                  fontWeight="600"
                >
                  343 m vs 330 m
                </text>
              </g>
            )}
          </svg>
        </ParallaxLayer>

        {/* Depth 1.1: Foreground Documentary Metric Panel */}
        <ParallaxLayer depth={1.1}>
          <div
            style={{
              position: "absolute",
              top: 76,
              left: 96,
              maxWidth: 520,
              background: STUDIO_THEME.colors.slateCard,
              border: "1.5px solid rgba(56, 189, 248, 0.4)",
              borderRadius: 20,
              padding: "28px 34px",
              boxShadow: "0 20px 50px rgba(2, 6, 23, 0.55)",
            }}
          >
            <div
              style={{
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: STUDIO_THEME.colors.skyBlue,
              }}
            >
              Record Elevation
            </div>
            <div
              style={{
                fontSize: 82,
                fontWeight: 900,
                color: "#ffffff",
                lineHeight: 1.05,
                marginTop: 8,
              }}
            >
              {metersCount}
              <span style={{ fontSize: 42, color: STUDIO_THEME.colors.skyBlue, marginLeft: 10 }}>
                m
              </span>
            </div>
            <div
              style={{
                fontSize: 22,
                color: STUDIO_THEME.colors.textMuted,
                marginTop: 10,
                lineHeight: 1.4,
              }}
            >
              Tallest bridge structure in the world—rising above the Eiffel Tower.
            </div>
          </div>
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};
