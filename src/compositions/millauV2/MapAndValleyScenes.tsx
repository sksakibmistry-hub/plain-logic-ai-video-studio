import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import {
  CameraStage,
  ParallaxLayer,
  SceneTransitionShell,
} from "../../studio2d/CameraStage";
import { StudioSvgDefs } from "../../studio2d/SvgDefs";
import { EASE_OUT_EXPO, STUDIO_THEME } from "../../studio2d/theme";

// Approximate points along the A75 corridor path from Northern France to Mediterranean
const ROUTE_POINTS = [
  { x: 965, y: 245 },
  { x: 978, y: 365 },
  { x: 992, y: 495 },
  { x: 1005, y: 610 },
  { x: 1045, y: 710 },
  { x: 1125, y: 795 },
];

const samplePolyline = (
  pts: { x: number; y: number }[],
  t: number
): { x: number; y: number } => {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (pts.length - 1);
  const idx = Math.min(pts.length - 2, Math.floor(scaled));
  const frac = scaled - idx;
  return {
    x: pts[idx].x + (pts[idx + 1].x - pts[idx].x) * frac,
    y: pts[idx].y + (pts[idx + 1].y - pts[idx].y) * frac,
  };
};

/**
 * Scene 3: Part A (0-165f) Animated 2D Topographical Map of France + Route South;
 *          Part B (145-430f) Camera zoom into layered 2D Millau Valley Gorge & Holiday Traffic Jam.
 */
export const FranceMapAndBottleneckScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();

  // Transition between France map (Part A) and Valley Gorge (Part B)
  const gorgeOpacity = interpolate(frame, [145, 190], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mapOpacity = 1 - gorgeOpacity;

  const routeProgress = interpolate(frame, [12, 130], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const carPos = samplePolyline(ROUTE_POINTS, routeProgress);

  const bottleneckPulse = 1 + Math.sin(frame * 0.24) * 0.16;
  const valleyJamProgress = interpolate(frame, [165, 360], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const delayHours = (
    interpolate(frame, [280, 390], [0.5, 3.5], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  ).toFixed(1);

  const totalRouteLen = 620;
  const routeDashOffset = interpolate(routeProgress, [0, 1], [totalRouteLen, 0]);

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      {/* PART A: 2D Illustrated Map of France */}
      {mapOpacity > 0.01 && (
        <AbsoluteFill style={{ opacity: mapOpacity }}>
          <CameraStage
            keyframes={[
              { frame: 0, x: 0, y: 20, zoom: 1.0 },
              { frame: 145, x: -35, y: -45, zoom: 1.15 },
              { frame: 190, x: -75, y: -110, zoom: 1.38 },
            ]}
          >
            <ParallaxLayer depth={0.25} baseScale={1.08}>
              <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
                <StudioSvgDefs prefix="s3map" />
                <rect width="1920" height="1080" fill="#07192f" />
                <rect width="1920" height="1080" fill="url(#s3map-grid)" />
                {/* Atlantic & Mediterranean sea gradients */}
                <ellipse cx="420" cy="480" rx="460" ry="520" fill="#0c345a" opacity="0.55" />
                <ellipse cx="1450" cy="860" rx="520" ry="300" fill="#0284c7" opacity="0.32" />
                <text
                  x="1330"
                  y="910"
                  fill="#7dd3fc"
                  fontSize="22"
                  fontWeight="700"
                  letterSpacing="0.22em"
                >
                  MEDITERRANEAN SEA
                </text>
              </svg>
            </ParallaxLayer>

            <ParallaxLayer depth={1.0}>
              <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
                <StudioSvgDefs prefix="s3fr" />
                {/* Stylized layered 2D France polygon with shadow + inner contour */}
                <g filter="url(#s3fr-shadow)">
                  <path
                    d="M 940 120 L 1140 180 L 1300 285 L 1350 420 L 1280 560 L 1330 715 L 1230 795 L 1090 835 L 950 875 L 770 845 L 675 745 L 705 560 L 580 435 L 555 320 L 725 265 L 820 155 Z"
                    fill="#143258"
                    stroke="#38bdf8"
                    strokeWidth="3.5"
                  />
                  {/* Massif Central highland topography highlight */}
                  <ellipse
                    cx="1005"
                    cy="595"
                    rx="155"
                    ry="118"
                    fill="#1e4976"
                    stroke="rgba(125,211,252,0.35)"
                    strokeWidth="2"
                  />
                </g>

                {/* Animated glowing corridor route */}
                <path
                  d="M 965 245 Q 985 430, 1005 610 Q 1045 715, 1125 795"
                  stroke="#0ea5e9"
                  strokeWidth="12"
                  strokeLinecap="round"
                  opacity="0.25"
                  strokeDasharray={totalRouteLen}
                  strokeDashoffset={routeDashOffset}
                />
                <path
                  d="M 965 245 Q 985 430, 1005 610 Q 1045 715, 1125 795"
                  stroke="#38bdf8"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeDasharray={totalRouteLen}
                  strokeDashoffset={routeDashOffset}
                />

                {/* Origin & Destination Markers */}
                <circle cx="965" cy="245" r="11" fill="#ffffff" stroke="#0284c7" strokeWidth="4" />
                <text x="990" y="252" fill="#f8fafc" fontSize="22" fontWeight="800">
                  NORTHERN FRANCE
                </text>

                <circle cx="1125" cy="795" r="11" fill="#fbbf24" stroke="#ffffff" strokeWidth="3" />
                <text x="1148" y="802" fill="#fde68a" fontSize="22" fontWeight="800">
                  MEDITERRANEAN COAST
                </text>

                {/* Moving 2D car badge along route */}
                <g transform={`translate(${carPos.x}, ${carPos.y})`}>
                  <circle r="18" fill="#fbbf24" opacity="0.28" />
                  <rect x="-12" y="-7" width="24" height="14" rx="5" fill="#fbbf24" stroke="#071121" strokeWidth="2" />
                </g>

                {/* Millau Valley choke point marker */}
                {routeProgress > 0.6 && (
                  <g>
                    <circle
                      cx="1005"
                      cy="610"
                      r={24 * bottleneckPulse}
                      fill="#f43f5e"
                      opacity="0.28"
                    />
                    <circle cx="1005" cy="610" r="10" fill="#f43f5e" stroke="#ffffff" strokeWidth="2.5" />
                    <rect
                      x="750"
                      y="584"
                      width="230"
                      height="50"
                      rx="10"
                      fill="rgba(127, 29, 29, 0.92)"
                      stroke="#fb7185"
                      strokeWidth="2"
                    />
                    <text
                      x="865"
                      y="615"
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="18"
                      fontWeight="800"
                    >
                      MILLAU VALLEY
                    </text>
                  </g>
                )}
              </svg>
            </ParallaxLayer>

            <ParallaxLayer depth={1.1}>
              <div
                style={{
                  position: "absolute",
                  top: 86,
                  left: 96,
                  maxWidth: 460,
                  background: STUDIO_THEME.colors.slateCard,
                  border: "1.5px solid rgba(56, 189, 248, 0.38)",
                  borderRadius: 18,
                  padding: "24px 30px",
                }}
              >
                <div
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: STUDIO_THEME.colors.skyBlue,
                  }}
                >
                  Geography &amp; Route
                </div>
                <h2
                  style={{
                    fontSize: 40,
                    fontWeight: 800,
                    color: "#ffffff",
                    margin: "8px 0 10px",
                    lineHeight: 1.15,
                  }}
                >
                  The Holiday Corridor South
                </h2>
                <p style={{ fontSize: 21, color: STUDIO_THEME.colors.textMuted, margin: 0, lineHeight: 1.4 }}>
                  A direct route from Paris and northern France toward the Mediterranean—funneled straight into a deep gorge.
                </p>
              </div>
            </ParallaxLayer>
          </CameraStage>
        </AbsoluteFill>
      )}

      {/* PART B: Layered 2D Millau Valley Gorge & Traffic Bottleneck */}
      {gorgeOpacity > 0.01 && (
        <AbsoluteFill style={{ opacity: gorgeOpacity }}>
          <CameraStage
            keyframes={[
              { frame: 145, x: 20, y: 12, zoom: 1.0 },
              { frame: duration, x: -25, y: -14, zoom: 1.08 },
            ]}
          >
            {/* Depth 0.2: Warm hazy valley sky */}
            <ParallaxLayer depth={0.2} baseScale={1.06}>
              <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
                <StudioSvgDefs prefix="s3g" />
                <rect width="1920" height="1080" fill="url(#s3g-sky-day)" />
                <circle cx="1560" cy="210" r="140" fill="#fde68a" opacity="0.22" />
              </svg>
            </ParallaxLayer>

            {/* Depth 0.45: Far valley slopes */}
            <ParallaxLayer depth={0.45} baseScale={1.06}>
              <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
                <StudioSvgDefs prefix="s3gf" />
                <path
                  d="M -60 440 Q 440 530, 960 660 Q 1480 520, 1980 420 L 1980 1080 L -60 1080 Z"
                  fill="url(#s3gf-hill-far)"
                />
              </svg>
            </ParallaxLayer>

            {/* Depth 0.85: Gorge slopes, Tarn River & winding bottleneck road */}
            <ParallaxLayer depth={0.85} baseScale={1.05}>
              <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
                <StudioSvgDefs prefix="s3gm" />
                {/* Left & right steep gorge hillsides */}
                <path
                  d="M -60 360 Q 380 490, 820 820 L -60 1080 Z"
                  fill="url(#s3gm-hill-warm)"
                />
                <path
                  d="M 1980 340 Q 1520 490, 1100 820 L 1980 1080 Z"
                  fill="url(#s3gm-hill-mid)"
                />
                {/* Valley floor */}
                <path
                  d="M 540 810 Q 960 885, 1380 810 L 1980 1080 L -60 1080 Z"
                  fill="#064e3b"
                />

                {/* Winding Tarn River */}
                <path
                  d="M 1050 640 Q 940 725, 1020 810 Q 1080 880, 920 990"
                  stroke="url(#s3gm-river)"
                  strokeWidth="44"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Winding hairpin valley road descending into Millau */}
                <path
                  d="M 110 470 Q 430 535, 360 630 Q 280 715, 680 780 Q 960 825, 1260 790 Q 1540 745, 1790 520"
                  stroke="#1e293b"
                  strokeWidth="34"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 110 470 Q 430 535, 360 630 Q 280 715, 680 780 Q 960 825, 1260 790 Q 1540 745, 1790 520"
                  stroke="#94a3b8"
                  strokeWidth="2.5"
                  strokeDasharray="14 14"
                  fill="none"
                />

                {/* Packed animated cars stuck in slow valley traffic with pulsing brake lights */}
                {[0.08, 0.14, 0.21, 0.28, 0.35, 0.42, 0.49, 0.55, 0.62, 0.68, 0.75, 0.82].map(
                  (baseT, idx) => {
                    const crawl = (baseT + valleyJamProgress * 0.04) % 0.92;
                    // Approximate curve along valley road
                    const x = 140 + crawl * 1580;
                    const y =
                      475 +
                      Math.sin(crawl * Math.PI) * 320 +
                      Math.sin(crawl * 11) * 28;
                    const colors = ["#e2e8f0", "#fbbf24", "#38bdf8", "#f87171", "#a7f3d0"];
                    const carColor = colors[idx % colors.length];
                    const brakeGlow = 0.45 + 0.55 * Math.abs(Math.sin(frame * 0.22 + idx));
                    return (
                      <g key={idx} transform={`translate(${x}, ${y})`}>
                        <rect
                          x="-18"
                          y="-9"
                          width="36"
                          height="18"
                          rx="5"
                          fill={carColor}
                          stroke="#0f172a"
                          strokeWidth="2"
                        />
                        {/* Red brake light glow */}
                        <circle
                          cx="-17"
                          cy="0"
                          r="8"
                          fill="#ef4444"
                          opacity={brakeGlow * 0.65}
                        />
                        <circle cx="-17" cy="0" r="3" fill="#fca5a5" />
                      </g>
                    );
                  }
                )}

                {/* Congestion glow zone in valley bottom */}
                <ellipse
                  cx="960"
                  cy="795"
                  rx={290 * (0.95 + Math.sin(frame * 0.15) * 0.05)}
                  ry="75"
                  fill="#ef4444"
                  opacity="0.22"
                />
              </svg>
            </ParallaxLayer>

            {/* Depth 1.1: Foreground Bottleneck & Delay HUD */}
            <ParallaxLayer depth={1.1}>
              <div
                style={{
                  position: "absolute",
                  top: 78,
                  left: 96,
                  right: 96,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    maxWidth: 640,
                    background: STUDIO_THEME.colors.slateCard,
                    border: "1.5px solid rgba(244, 63, 94, 0.55)",
                    borderRadius: 20,
                    padding: "24px 32px",
                    boxShadow: "0 20px 50px rgba(2, 6, 23, 0.55)",
                  }}
                >
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 800,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "#fb7185",
                    }}
                  >
                    Valley Bottleneck
                  </div>
                  <h2
                    style={{
                      fontSize: 44,
                      fontWeight: 800,
                      color: "#ffffff",
                      margin: "8px 0 10px",
                      lineHeight: 1.15,
                    }}
                  >
                    Trapped on Narrow Valley Roads
                  </h2>
                  <p style={{ fontSize: 21, color: "#cbd5e1", margin: 0, lineHeight: 1.4 }}>
                    Every vehicle had to descend steep, winding roads through Millau before climbing out the other side.
                  </p>
                </div>

                {/* Animated Delay Clock Badge */}
                <div
                  style={{
                    background: "rgba(127, 29, 29, 0.9)",
                    border: "2px solid #fb7185",
                    borderRadius: 20,
                    padding: "22px 30px",
                    textAlign: "center",
                    boxShadow: "0 18px 40px rgba(0, 0, 0, 0.45)",
                  }}
                >
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      letterSpacing: "0.18em",
                      color: "#fecdd3",
                      textTransform: "uppercase",
                    }}
                  >
                    Holiday Delay
                  </div>
                  <div
                    style={{
                      fontSize: 54,
                      fontWeight: 900,
                      color: "#ffffff",
                      marginTop: 4,
                    }}
                  >
                    {delayHours}+ hrs
                  </div>
                  <div style={{ fontSize: 16, color: "#fda4af", fontWeight: 600 }}>
                    Gridlock through the valley
                  </div>
                </div>
              </div>
            </ParallaxLayer>
          </CameraStage>
        </AbsoluteFill>
      )}
    </SceneTransitionShell>
  );
};
