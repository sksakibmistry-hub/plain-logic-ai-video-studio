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
import {
  CenteredEditorialHeader,
  useAnimatedMetric,
} from "../../studio2d/primitives";
import { EASE_OUT_EXPO, STUDIO_THEME } from "../../studio2d/theme";

/**
 * Scene 1: Atmospheric twilight intro with sunlit bloom, 2D silhouette masts
 * emerging from drifting mist clouds, and crisp editorial title lockup.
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
  const lineWidth = interpolate(frame, [10, 42], [0, 340], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mistDrift = interpolate(frame, [0, duration], [-50, 55]);
  const sunGlow = 0.22 + Math.sin(frame * 0.08) * 0.04;

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={10} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: -16, y: 10, zoom: 1.04 },
          { frame: duration, x: 14, y: -8, zoom: 1.14 },
        ]}
      >
        <ParallaxLayer depth={0.45} baseScale={1.08}>
          <Img
            src={staticFile("images/millau-v2-mist.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "52% 45%",
              filter: "saturate(1.2) contrast(1.07)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(7,17,33,0.56) 0%, rgba(15,34,61,0.34) 48%, rgba(7,17,33,0.84) 100%)",
            }}
          />
        </ParallaxLayer>

        <ParallaxLayer depth={0.85}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <defs>
              <linearGradient id="intro-mist-g" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0" />
                <stop offset="55%" stopColor="#e0f2fe" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#071121" stopOpacity="0.72" />
              </linearGradient>
              <radialGradient id="intro-sun-bloom" cx="50%" cy="42%" r="48%">
                <stop offset="0%" stopColor="#fbbf24" stopOpacity={sunGlow} />
                <stop offset="60%" stopColor="#38bdf8" stopOpacity="0.08" />
                <stop offset="100%" stopColor="#071121" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="1920" height="1080" fill="url(#intro-sun-bloom)" />
            <g transform={`translate(${mistDrift}, 0)`}>
              <ellipse cx="420" cy="830" rx="540" ry="115" fill="url(#intro-mist-g)" />
              <ellipse cx="1380" cy="860" rx="660" ry="135" fill="url(#intro-mist-g)" />
            </g>
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.15}>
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
                transform: `translateY(${(1 - titleReveal) * 28}px)`,
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  padding: "8px 24px",
                  borderRadius: 999,
                  backgroundColor: "rgba(14, 165, 233, 0.22)",
                  border: "1.5px solid rgba(56, 189, 248, 0.6)",
                  fontSize: 18,
                  fontWeight: 800,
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
                  fontSize: 100,
                  fontWeight: 900,
                  color: "#ffffff",
                  margin: 0,
                  letterSpacing: "-0.03em",
                  textShadow: "0 16px 42px rgba(2, 6, 23, 0.78)",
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
 * Scene 2: Detailed 2D height comparison (330m Eiffel Tower vs 343m Millau split-Y pier & mast).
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
    frame: frame - 130,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const headerReveal = interpolate(frame, [4, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const metersCount = useAnimatedMetric(26, 102, 0, 343);
  const eiffelCount = useAnimatedMetric(10, 76, 0, 330);

  const groundY = 835;
  const maxPx = 540;
  const eiffelHeight = (330 / 350) * maxPx * eiffelGrow;
  const millauHeight = (343 / 350) * maxPx * millauGrow;
  const eiffelTopY = groundY - eiffelHeight;
  const millauTopY = groundY - millauHeight;

  const deckRatio = 255 / 343;
  const deckY = groundY - millauHeight * deckRatio;
  const splitY = deckY + (groundY - deckY) * 0.34;

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 0, y: 18, zoom: 1.0 },
          { frame: 118, x: 0, y: -6, zoom: 1.04 },
          { frame: duration, x: -12, y: -20, zoom: 1.09 },
        ]}
      >
        <ParallaxLayer depth={0.2} baseScale={1.06}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="s2" />
            <rect width="1920" height="1080" fill="url(#s2-sky-dusk)" />
            <rect width="1920" height="1080" fill="url(#s2-grid)" />
            <circle cx="1520" cy="240" r="240" fill="#fbbf24" opacity="0.12" />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={0.45} baseScale={1.06}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="s2m" />
            <path
              d="M -60 770 L 260 630 L 580 720 L 940 600 L 1320 700 L 1660 610 L 1980 740 L 1980 1080 L -60 1080 Z"
              fill="url(#s2m-hill-far)"
              opacity="0.72"
            />
            <path
              d="M -60 845 Q 420 785, 960 835 T 1980 815 L 1980 1080 L -60 1080 Z"
              fill="url(#s2m-hill-mid)"
              opacity="0.92"
            />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.0}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="s2hero" />

            {[100, 200, 300].map((m) => {
              const y = groundY - (m / 350) * maxPx;
              return (
                <g key={m} opacity="0.34">
                  <line
                    x1="280"
                    y1={y}
                    x2="1640"
                    y2={y}
                    stroke="#93c5fd"
                    strokeWidth="1.5"
                    strokeDasharray="8 10"
                  />
                  <text x="215" y={y + 6} fill="#bae6fd" fontSize="18" fontWeight="700">
                    {m}m
                  </text>
                </g>
              );
            })}

            <rect x="0" y={groundY} width="1920" height="245" fill="#06281e" />
            <line x1="220" y1={groundY} x2="1700" y2={groundY} stroke="#38bdf8" strokeWidth="3" />

            {/* EIFFEL TOWER with detailed lattice truss & arch */}
            <g filter="url(#s2hero-shadow)">
              <path
                d={`M 580 ${groundY} Q 646 ${groundY - eiffelHeight * 0.45} 670 ${eiffelTopY + 34} L 677 ${eiffelTopY} L 683 ${eiffelTopY} L 690 ${eiffelTopY + 34} Q 714 ${groundY - eiffelHeight * 0.45} 780 ${groundY} L 736 ${groundY} Q 704 ${groundY - eiffelHeight * 0.14} 680 ${groundY - eiffelHeight * 0.14} Q 656 ${groundY - eiffelHeight * 0.14} 624 ${groundY} Z`}
                fill="url(#s2hero-eiffel-gold)"
              />
              {/* Inner lattice cross-bracing */}
              {eiffelHeight > 80 &&
                [0.2, 0.34, 0.56, 0.72].map((lvl) => {
                  const y = groundY - eiffelHeight * lvl;
                  const halfSpan = 72 * (1 - lvl * 0.82);
                  return (
                    <line
                      key={lvl}
                      x1={680 - halfSpan}
                      y1={y}
                      x2={680 + halfSpan}
                      y2={y}
                      stroke="#fef3c7"
                      strokeWidth="2.5"
                      opacity="0.55"
                    />
                  );
                })}
              {/* Observation decks */}
              <rect
                x="624"
                y={groundY - eiffelHeight * 0.24}
                width="112"
                height="12"
                rx="3"
                fill="#fef3c7"
                opacity={eiffelGrow}
              />
              <rect
                x="646"
                y={groundY - eiffelHeight * 0.48}
                width="68"
                height="10"
                rx="3"
                fill="#fef3c7"
                opacity={eiffelGrow}
              />
              <rect
                x="667"
                y={groundY - eiffelHeight * 0.83}
                width="26"
                height="7"
                rx="2"
                fill="#fef3c7"
                opacity={eiffelGrow}
              />
              <circle cx="680" cy={eiffelTopY} r="6" fill="#fde68a" opacity={eiffelGrow} />
            </g>

            {/* Eiffel inline label */}
            <g opacity={eiffelGrow}>
              <rect
                x="570"
                y={eiffelTopY - 72}
                width="220"
                height="56"
                rx="14"
                fill="rgba(7, 17, 33, 0.9)"
                stroke="#fbbf24"
                strokeWidth="2"
              />
              <text
                x="680"
                y={eiffelTopY - 46}
                textAnchor="middle"
                fill="#fcd34d"
                fontSize="14"
                fontWeight="800"
                letterSpacing="0.08em"
              >
                EIFFEL TOWER
              </text>
              <text
                x="680"
                y={eiffelTopY - 24}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="22"
                fontWeight="900"
              >
                {eiffelCount} m
              </text>
            </g>

            {/* MILLAU VIADUCT SPLIT-Y PIER + DECK + INVERTED-V MAST */}
            <g filter="url(#s2hero-shadow)">
              {/* Lower monolithic concrete pier */}
              <polygon
                points={`1164,${groundY} 1200,${groundY} 1200,${splitY} 1175,${splitY}`}
                fill="url(#s2hero-concrete-light)"
              />
              <polygon
                points={`1200,${groundY} 1236,${groundY} 1225,${splitY} 1200,${splitY}`}
                fill="url(#s2hero-concrete-shadow)"
              />
              {/* Signature split-Y concrete forks supporting the steel deck */}
              <polygon
                points={`1175,${splitY} 1196,${splitY} 1176,${deckY} 1160,${deckY}`}
                fill="url(#s2hero-concrete-light)"
              />
              <polygon
                points={`1204,${splitY} 1225,${splitY} 1240,${deckY} 1224,${deckY}`}
                fill="url(#s2hero-concrete-shadow)"
              />
              {/* Steel bridge deck section */}
              <rect
                x="985"
                y={deckY - 16}
                width={430 * millauGrow}
                height="18"
                rx="4"
                fill="url(#s2hero-steel-deck)"
              />
              <rect
                x="985"
                y={deckY - 16}
                width={430 * millauGrow}
                height="3.5"
                fill="#f8fafc"
                opacity="0.85"
              />
              {/* Stay cables fanning from mast */}
              {[-175, -145, -115, -85, -55, 55, 85, 115, 145, 175].map((dx, i) => (
                <line
                  key={dx}
                  x1="1200"
                  y1={millauTopY + 26 + Math.abs(i - 4.5) * 9}
                  x2={1200 + dx * millauGrow}
                  y2={deckY - 16}
                  stroke="#7dd3fc"
                  strokeWidth="2.4"
                  opacity={millauGrow * 0.92}
                />
              ))}
              {/* Tapered steel mast */}
              <polygon
                points={`1183,${deckY - 16} 1200,${deckY - 16} 1200,${millauTopY} 1194,${millauTopY}`}
                fill="url(#s2hero-steel-pylon)"
              />
              <polygon
                points={`1200,${deckY - 16} 1217,${deckY - 16} 1206,${millauTopY} 1200,${millauTopY}`}
                fill="#94a3b8"
              />
              <circle
                cx="1200"
                cy={millauTopY}
                r="7"
                fill="#38bdf8"
                filter="url(#s2hero-glow)"
                opacity={millauGrow}
              />
            </g>

            {/* Millau Mast inline height badge */}
            <g opacity={millauGrow}>
              <rect
                x="1090"
                y={millauTopY - 76}
                width="220"
                height="58"
                rx="14"
                fill="rgba(7, 17, 33, 0.92)"
                stroke="#38bdf8"
                strokeWidth="2"
              />
              <text
                x="1200"
                y={millauTopY - 50}
                textAnchor="middle"
                fill="#7dd3fc"
                fontSize="14"
                fontWeight="800"
                letterSpacing="0.08em"
              >
                MILLAU VIADUCT
              </text>
              <text
                x="1200"
                y={millauTopY - 26}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="24"
                fontWeight="900"
              >
                {metersCount} m
              </text>
            </g>

            {/* Comparison datum line + "+13 m TALLER" badge */}
            {badgePop > 0.02 && (
              <g opacity={badgePop}>
                <line
                  x1="680"
                  y1={eiffelTopY}
                  x2="1325"
                  y2={eiffelTopY}
                  stroke="#fbbf24"
                  strokeWidth="2.5"
                  strokeDasharray="7 7"
                />
                <line
                  x1="1325"
                  y1={millauTopY}
                  x2="1325"
                  y2={eiffelTopY}
                  stroke="#22d3ee"
                  strokeWidth="4"
                />
                <rect
                  x="1348"
                  y={millauTopY - 6}
                  width="224"
                  height="56"
                  rx="14"
                  fill="rgba(8, 47, 73, 0.95)"
                  stroke="#22d3ee"
                  strokeWidth="2.5"
                />
                <text
                  x="1460"
                  y={millauTopY + 19}
                  textAnchor="middle"
                  fill="#67e8f9"
                  fontSize="16"
                  fontWeight="800"
                  letterSpacing="0.06em"
                >
                  +13 m TALLER
                </text>
                <text
                  x="1460"
                  y={millauTopY + 40}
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

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Record Elevation"
            title="Reaching 343 Metres High"
            highlightText="343 Metres"
            accentColor={STUDIO_THEME.colors.skyBlue}
            opacity={headerReveal}
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};
