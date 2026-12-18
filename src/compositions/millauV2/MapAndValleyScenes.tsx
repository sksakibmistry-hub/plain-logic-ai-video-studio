import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import {
  CameraStage,
  ParallaxLayer,
  SceneTransitionShell,
} from "../../studio2d/CameraStage";
import { StudioSvgDefs } from "../../studio2d/SvgDefs";
import { CenteredEditorialHeader } from "../../studio2d/primitives";
import { EASE_OUT_EXPO, STUDIO_THEME } from "../../studio2d/theme";

const ROUTE_POINTS = [
  { x: 965, y: 270 },
  { x: 978, y: 385 },
  { x: 992, y: 505 },
  { x: 1005, y: 615 },
  { x: 1045, y: 715 },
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
 * Scene 3: Part A (0-185f) Animated 2D France transit map;
 *          Part B (150-430f) Camera zoom into layered 2D Millau Valley Gorge & Traffic Jam
 *          with limestone cliff strata, town silhouettes, and animated delay timer.
 */
export const FranceMapAndBottleneckScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();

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
  const delayHours = interpolate(frame, [265, 390], [0.5, 3.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }).toFixed(1);
  const clockAngle = interpolate(frame, [250, 395], [0, 270], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const totalRouteLen = 620;
  const routeDashOffset = interpolate(routeProgress, [0, 1], [totalRouteLen, 0]);

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      {/* PART A: 2D Illustrated Map of France */}
      {mapOpacity > 0.01 && (
        <AbsoluteFill style={{ opacity: mapOpacity }}>
          <CameraStage
            keyframes={[
              { frame: 0, x: 0, y: 12, zoom: 1.0 },
              { frame: 145, x: -20, y: -35, zoom: 1.12 },
              { frame: 190, x: -55, y: -95, zoom: 1.34 },
            ]}
          >
            <ParallaxLayer depth={0.25} baseScale={1.08}>
              <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
                <StudioSvgDefs prefix="s3map" />
                <rect width="1920" height="1080" fill="#07192f" />
                <rect width="1920" height="1080" fill="url(#s3map-grid)" />
                <ellipse cx="420" cy="480" rx="460" ry="520" fill="#0c345a" opacity="0.55" />
                <ellipse cx="1450" cy="860" rx="520" ry="300" fill="#0284c7" opacity="0.34" />
                <text
                  x="1330"
                  y="900"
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
                <g filter="url(#s3fr-shadow)">
                  <path
                    d="M 940 165 L 1140 215 L 1300 310 L 1350 440 L 1280 570 L 1330 715 L 1230 795 L 1090 835 L 950 875 L 770 845 L 675 745 L 705 565 L 580 445 L 555 340 L 725 285 L 820 195 Z"
                    fill="#143258"
                    stroke="#38bdf8"
                    strokeWidth="3.5"
                  />
                  {/* Topographical elevation rings */}
                  <ellipse
                    cx="1005"
                    cy="610"
                    rx="195"
                    ry="140"
                    fill="none"
                    stroke="rgba(56,189,248,0.22)"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                  <ellipse
                    cx="1005"
                    cy="610"
                    rx="145"
                    ry="104"
                    fill="#1e4976"
                    stroke="rgba(125,211,252,0.4)"
                    strokeWidth="2"
                  />
                </g>

                <path
                  d="M 965 270 Q 985 445, 1005 615 Q 1045 715, 1125 795"
                  stroke="#0ea5e9"
                  strokeWidth="12"
                  strokeLinecap="round"
                  opacity="0.25"
                  strokeDasharray={totalRouteLen}
                  strokeDashoffset={routeDashOffset}
                />
                <path
                  d="M 965 270 Q 985 445, 1005 615 Q 1045 715, 1125 795"
                  stroke="#38bdf8"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={totalRouteLen}
                  strokeDashoffset={routeDashOffset}
                />

                <circle cx="965" cy="270" r="12" fill="#ffffff" stroke="#0284c7" strokeWidth="4" />
                <text x="992" y="278" fill="#f8fafc" fontSize="22" fontWeight="800">
                  NORTHERN FRANCE
                </text>

                <circle cx="1125" cy="795" r="12" fill="#fbbf24" stroke="#ffffff" strokeWidth="3" />
                <text x="1150" y="803" fill="#fde68a" fontSize="22" fontWeight="800">
                  MEDITERRANEAN COAST
                </text>

                <g transform={`translate(${carPos.x}, ${carPos.y})`}>
                  <circle r="20" fill="#fbbf24" opacity="0.3" />
                  <rect x="-13" y="-7.5" width="26" height="15" rx="5" fill="#fbbf24" stroke="#071121" strokeWidth="2" />
                </g>

                {routeProgress > 0.58 && (
                  <g>
                    <circle
                      cx="1005"
                      cy="615"
                      r={28 * bottleneckPulse}
                      fill="#f43f5e"
                      opacity="0.32"
                    />
                    <circle cx="1005" cy="615" r="11" fill="#f43f5e" stroke="#ffffff" strokeWidth="3" />
                    <rect
                      x="740"
                      y="588"
                      width="240"
                      height="52"
                      rx="12"
                      fill="rgba(127, 29, 29, 0.94)"
                      stroke="#fb7185"
                      strokeWidth="2.5"
                    />
                    <text
                      x="860"
                      y="621"
                      textAnchor="middle"
                      fill="#ffffff"
                      fontSize="19"
                      fontWeight="800"
                    >
                      MILLAU VALLEY
                    </text>
                  </g>
                )}
              </svg>
            </ParallaxLayer>

            <ParallaxLayer depth={1.08}>
              <CenteredEditorialHeader
                kicker="Holiday Corridor"
                title="Northern France to the Mediterranean"
                highlightText="Mediterranean"
                accentColor={STUDIO_THEME.colors.skyBlue}
              />
            </ParallaxLayer>
          </CameraStage>
        </AbsoluteFill>
      )}

      {/* PART B: Layered 2D Millau Valley Gorge & Traffic Bottleneck */}
      {gorgeOpacity > 0.01 && (
        <AbsoluteFill style={{ opacity: gorgeOpacity }}>
          <CameraStage
            keyframes={[
              { frame: 145, x: 20, y: 10, zoom: 1.0 },
              { frame: duration, x: -24, y: -12, zoom: 1.08 },
            ]}
          >
            <ParallaxLayer depth={0.2} baseScale={1.06}>
              <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
                <StudioSvgDefs prefix="s3g" />
                <rect width="1920" height="1080" fill="url(#s3g-sky-day)" />
                <circle cx="1560" cy="210" r="140" fill="#fde68a" opacity="0.22" />
              </svg>
            </ParallaxLayer>

            <ParallaxLayer depth={0.45} baseScale={1.06}>
              <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
                <StudioSvgDefs prefix="s3gf" />
                <path
                  d="M -60 440 Q 440 530, 960 660 Q 1480 520, 1980 420 L 1980 1080 L -60 1080 Z"
                  fill="url(#s3gf-hill-far)"
                />
              </svg>
            </ParallaxLayer>

            <ParallaxLayer depth={0.85} baseScale={1.05}>
              <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
                <StudioSvgDefs prefix="s3gm" />
                {/* Left & right plateau hillsides */}
                <path d="M -60 350 Q 380 490, 820 820 L -60 1080 Z" fill="url(#s3gm-hill-warm)" />
                <path d="M 1980 330 Q 1520 490, 1100 820 L 1980 1080 Z" fill="url(#s3gm-hill-mid)" />
                {/* Limestone cliff strata bands */}
                <path
                  d="M -60 375 Q 190 420, 390 505 L 335 535 Q 150 455, -60 415 Z"
                  fill="#a8a29e"
                  opacity="0.45"
                />
                <path
                  d="M 1980 365 Q 1710 425, 1510 510 L 1565 540 Q 1750 460, 1980 405 Z"
                  fill="#a8a29e"
                  opacity="0.4"
                />
                <path d="M 540 810 Q 960 885, 1380 810 L 1980 1080 L -60 1080 Z" fill="#064e3b" />

                {/* Tarn River */}
                <path
                  d="M 1050 640 Q 940 725, 1020 810 Q 1080 880, 920 990"
                  stroke="url(#s3gm-river)"
                  strokeWidth="44"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Small Millau valley village rooftops */}
                {[820, 855, 895, 930, 1085, 1120].map((hx, i) => (
                  <g key={hx} transform={`translate(${hx}, ${748 + (i % 2) * 14})`}>
                    <rect width="26" height="16" fill="#e2e8f0" rx="2" />
                    <polygon points="-2,0 13,-10 28,0" fill="#c2410c" />
                  </g>
                ))}

                {/* Winding bottleneck road */}
                <path
                  d="M 110 470 Q 430 535, 360 630 Q 280 715, 680 780 Q 960 825, 1260 790 Q 1540 745, 1790 520"
                  stroke="#1e293b"
                  strokeWidth="36"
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

                {[0.08, 0.14, 0.21, 0.28, 0.35, 0.42, 0.49, 0.55, 0.62, 0.68, 0.75, 0.82].map(
                  (baseT, idx) => {
                    const crawl = (baseT + valleyJamProgress * 0.04) % 0.92;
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
                          x="-19"
                          y="-9.5"
                          width="38"
                          height="19"
                          rx="5"
                          fill={carColor}
                          stroke="#0f172a"
                          strokeWidth="2"
                        />
                        <circle cx="-18" cy="0" r="8" fill="#ef4444" opacity={brakeGlow * 0.68} />
                        <circle cx="-18" cy="0" r="3" fill="#fca5a5" />
                      </g>
                    );
                  }
                )}

                <ellipse
                  cx="960"
                  cy="795"
                  rx={290 * (0.95 + Math.sin(frame * 0.15) * 0.05)}
                  ry="75"
                  fill="#ef4444"
                  opacity="0.22"
                />

                {/* Inline animated clock dial right above the valley jam */}
                <g transform="translate(960, 620)">
                  <rect
                    x="-115"
                    y="-40"
                    width="230"
                    height="80"
                    rx="16"
                    fill="rgba(127, 29, 29, 0.93)"
                    stroke="#fb7185"
                    strokeWidth="2.5"
                  />
                  <circle cx="-68" cy="0" r="22" fill="#071121" stroke="#fda4af" strokeWidth="2.5" />
                  <line
                    x1="-68"
                    y1="0"
                    x2={-68 + Math.cos((clockAngle * Math.PI) / 180) * 14}
                    y2={Math.sin((clockAngle * Math.PI) / 180) * 14}
                    stroke="#fbbf24"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <text x="-32" y="-4" fill="#fecdd3" fontSize="13" fontWeight="800" letterSpacing="0.08em">
                    VALLEY DELAY
                  </text>
                  <text x="-32" y="22" fill="#ffffff" fontSize="24" fontWeight="900">
                    {delayHours}+ HRS
                  </text>
                </g>
              </svg>
            </ParallaxLayer>

            <ParallaxLayer depth={1.08}>
              <CenteredEditorialHeader
                kicker="Holiday Bottleneck"
                title="Gridlock on Narrow Valley Roads"
                highlightText="Gridlock"
                accentColor="#fb7185"
              />
            </ParallaxLayer>
          </CameraStage>
        </AbsoluteFill>
      )}
    </SceneTransitionShell>
  );
};
