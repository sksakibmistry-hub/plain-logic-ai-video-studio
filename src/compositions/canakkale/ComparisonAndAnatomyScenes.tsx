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
  SvgCalloutPin,
  useAnimatedMetric,
} from "../../studio2d/primitives";
import { EASE_OUT_EXPO, STUDIO_THEME } from "../../studio2d/theme";

/**
 * Scene 3: Scaled 2D total crossing length comparison:
 * Millau Viaduct (2,460 m) vs 1915 Çanakkale Bridge (4,608 m incl. approach viaducts).
 */
export const LengthComparisonScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const millauBarP = interpolate(frame, [16, 130], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const canakkaleBarP = interpolate(frame, [155, 295], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const diffPop = spring({
    frame: frame - 285,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const millauLen = useAnimatedMetric(16, 130, 0, 2460);
  const canakkaleLen = useAnimatedMetric(155, 295, 0, 4608);

  const maxBarPx = 1440; // represents 4,608 m
  const millauWidth = (2460 / 4608) * maxBarPx * millauBarP;
  const canakkaleWidth = maxBarPx * canakkaleBarP;
  const approachWidth = ((4608 - 2023) / 2 / 4608) * maxBarPx;
  const mainSpanWidth = (2023 / 4608) * maxBarPx;

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 18, y: 8, zoom: 1.0 },
          { frame: duration, x: -16, y: -8, zoom: 1.06 },
        ]}
      >
        <ParallaxLayer depth={0.2} baseScale={1.06}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="c3" />
            <rect width="1920" height="1080" fill="#071529" />
            <rect width="1920" height="1080" fill="url(#c3-grid)" />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.0}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="c3h" />

            {/* Scale grid ticks (0m .. 4,608m) */}
            {[0, 1000, 2000, 3000, 4000, 4608].map((m) => {
              const x = 240 + (m / 4608) * maxBarPx;
              return (
                <g key={m} opacity="0.34">
                  <line
                    x1={x}
                    y1="260"
                    x2={x}
                    y2="870"
                    stroke="#94a3b8"
                    strokeWidth="1.5"
                    strokeDasharray="6 8"
                  />
                  <text
                    x={x}
                    y="898"
                    textAnchor="middle"
                    fill="#cbd5e1"
                    fontSize="16"
                    fontWeight="700"
                  >
                    {m.toLocaleString("en-US")}m
                  </text>
                </g>
              );
            })}

            {/* ROW 1: Millau Viaduct (2,460 m) */}
            <g transform="translate(240, 320)">
              <text x="0" y="-18" fill="#7dd3fc" fontSize="22" fontWeight="800" letterSpacing="0.06em">
                MILLAU VIADUCT (FRANCE)
              </text>
              <rect
                x="0"
                y="0"
                width={maxBarPx}
                height="130"
                rx="18"
                fill="rgba(15, 34, 61, 0.55)"
                stroke="rgba(56, 189, 248, 0.25)"
                strokeWidth="2"
              />
              <rect
                x="0"
                y="0"
                width={millauWidth}
                height="130"
                rx="18"
                fill="rgba(14, 165, 233, 0.28)"
                stroke="#38bdf8"
                strokeWidth="3"
              />
              {/* Scaled 7-pylon cable-stayed silhouette inside bar */}
              {millauWidth > 60 && (
                <g opacity={Math.min(1, millauBarP * 1.4)}>
                  <rect x="24" y="84" width={Math.max(0, millauWidth - 48)} height="8" rx="3" fill="#e2e8f0" />
                  {[0.14, 0.26, 0.38, 0.5, 0.62, 0.74, 0.86].map((r) => {
                    const px = 24 + (millauWidth - 48) * r;
                    return (
                      <g key={r}>
                        <rect x={px - 3} y="42" width="6" height="72" fill="#7dd3fc" />
                        <line x1={px} y1="45" x2={px - 34} y2="84" stroke="#bae6fd" strokeWidth="1.5" />
                        <line x1={px} y1="45" x2={px + 34} y2="84" stroke="#bae6fd" strokeWidth="1.5" />
                      </g>
                    );
                  })}
                </g>
              )}
              <text
                x={millauWidth + 24}
                y="78"
                fill="#ffffff"
                fontSize="40"
                fontWeight="900"
              >
                {millauLen.toLocaleString("en-US")} m
              </text>
            </g>

            {/* ROW 2: 1915 Çanakkale Bridge (4,608 m) */}
            <g transform="translate(240, 565)">
              <text x="0" y="-18" fill="#fca5a5" fontSize="22" fontWeight="800" letterSpacing="0.06em">
                1915 ÇANAKKALE BRIDGE (TÜRKIYE) • TOTAL CROSSING
              </text>
              <rect
                x="0"
                y="0"
                width={maxBarPx}
                height="175"
                rx="18"
                fill="rgba(15, 34, 61, 0.55)"
                stroke="rgba(248, 113, 113, 0.28)"
                strokeWidth="2"
              />
              {/* Approach viaduct segments + main suspension span */}
              <rect
                x="0"
                y="0"
                width={canakkaleWidth}
                height="175"
                rx="18"
                fill="rgba(220, 38, 38, 0.24)"
                stroke="#ef4444"
                strokeWidth="3"
              />

              {/* Highlighted approach viaduct zones */}
              {canakkaleBarP > 0.2 && (
                <g opacity={canakkaleBarP}>
                  <rect x="10" y="18" width={approachWidth - 16} height="26" rx="8" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" strokeWidth="1.5" />
                  <text x={approachWidth / 2} y="36" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="800">
                    APPROACH VIADUCT
                  </text>

                  <rect x={approachWidth + mainSpanWidth + 6} y="18" width={Math.max(0, canakkaleWidth - approachWidth - mainSpanWidth - 16)} height="26" rx="8" fill="rgba(251,191,36,0.22)" stroke="#fbbf24" strokeWidth="1.5" />
                  {canakkaleWidth > approachWidth + mainSpanWidth + 160 && (
                    <text
                      x={approachWidth + mainSpanWidth + approachWidth / 2}
                      y="36"
                      textAnchor="middle"
                      fill="#fde68a"
                      fontSize="13"
                      fontWeight="800"
                    >
                      APPROACH VIADUCT
                    </text>
                  )}
                </g>
              )}

              {/* Scaled suspension bridge silhouette */}
              {canakkaleWidth > 80 && (
                <g opacity={canakkaleBarP}>
                  <rect x="20" y="128" width={Math.max(0, canakkaleWidth - 40)} height="10" rx="3" fill="#ffffff" />
                  {/* Left & Right red-white main towers */}
                  {canakkaleWidth > approachWidth && (
                    <rect x={approachWidth - 7} y="54" width="14" height="104" rx="2" fill="#ef4444" />
                  )}
                  {canakkaleWidth > approachWidth + mainSpanWidth && (
                    <rect x={approachWidth + mainSpanWidth - 7} y="54" width="14" height="104" rx="2" fill="#ef4444" />
                  )}
                  <path
                    d={`M ${Math.max(20, approachWidth - 170)} 128 Q ${approachWidth - 80} 98 ${approachWidth} 56 Q ${approachWidth + mainSpanWidth / 2} 145 ${approachWidth + mainSpanWidth} 56 Q ${approachWidth + mainSpanWidth + 80} 98 ${Math.min(canakkaleWidth - 20, approachWidth + mainSpanWidth + 170)} 128`}
                    stroke="#fde68a"
                    strokeWidth="4"
                    fill="none"
                  />
                </g>
              )}

              {/* Total 4,608 m counter badge */}
              <g opacity={canakkaleBarP > 0.05 ? 1 : 0}>
                <rect
                  x={Math.min(maxBarPx - 270, Math.max(20, canakkaleWidth - 270))}
                  y="196"
                  width="270"
                  height="64"
                  rx="14"
                  fill="rgba(127, 29, 29, 0.94)"
                  stroke="#fbbf24"
                  strokeWidth="2.5"
                />
                <text
                  x={Math.min(maxBarPx - 135, Math.max(155, canakkaleWidth - 135))}
                  y="239"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="36"
                  fontWeight="900"
                >
                  {canakkaleLen.toLocaleString("en-US")} m
                </text>
              </g>
            </g>

            {/* +2,148 m comparison callout */}
            {diffPop > 0.02 && (
              <g opacity={diffPop}>
                <rect
                  x="1300"
                  y="340"
                  width="360"
                  height="90"
                  rx="18"
                  fill="rgba(7, 17, 33, 0.94)"
                  stroke="#fbbf24"
                  strokeWidth="2.5"
                />
                <text x="1480" y="376" textAnchor="middle" fill="#fde68a" fontSize="16" fontWeight="800" letterSpacing="0.12em">
                  NEARLY 2× LONGER CROSSING
                </text>
                <text x="1480" y="410" textAnchor="middle" fill="#ffffff" fontSize="28" fontWeight="900">
                  4,608 m vs 2,460 m
                </text>
              </g>
            )}
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Scale Comparison"
            title="Total Crossing: 4,608 Metres"
            highlightText="4,608 Metres"
            accentColor="#ef4444"
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 4: Part A (0-150f) Real daytime photo reveal (canakkale-day.jpg);
 *          Part B (135-590f) Animated 2D Comparison Diagram:
 *          Cable-Stayed (Millau) vs Suspension (1915 Çanakkale) with flowing tension/load paths.
 */
export const SuspensionVsCableStayedScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();

  const diagramOpacity = interpolate(frame, [135, 172], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const photoOpacity = 1 - diagramOpacity;
  const photoZoom = interpolate(frame, [0, 165], [1.02, 1.12]);

  const localF = Math.max(0, frame - 140);
  const millauReveal = interpolate(localF, [8, 85], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const mainCableReveal = interpolate(localF, [110, 215], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hangerReveal = interpolate(localF, [210, 320], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dashFlow = -(frame * 4.5);

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      {/* PART A: Real Daytime Suspension Photo */}
      {photoOpacity > 0.01 && (
        <AbsoluteFill style={{ opacity: photoOpacity }}>
          <CameraStage
            keyframes={[
              { frame: 0, x: -16, y: 8, zoom: 1.02 },
              { frame: 172, x: 16, y: -10, zoom: 1.1 },
            ]}
          >
            <ParallaxLayer depth={0.6} baseScale={1.06}>
              <Img
                src={staticFile("images/canakkale-day.jpg")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "45% 42%",
                  transform: `scale(${photoZoom})`,
                  filter: "saturate(1.15) contrast(1.06)",
                }}
              />
              <AbsoluteFill
                style={{
                  background:
                    "linear-gradient(180deg, rgba(7,17,33,0.58) 0%, rgba(7,17,33,0.12) 48%, rgba(7,17,33,0.78) 100%)",
                }}
              />
            </ParallaxLayer>

            <ParallaxLayer depth={1.08}>
              <CenteredEditorialHeader
                kicker="Structural Design"
                title="A True Suspension Bridge"
                highlightText="Suspension Bridge"
                accentColor={STUDIO_THEME.colors.amberGold}
              />
            </ParallaxLayer>
          </CameraStage>
        </AbsoluteFill>
      )}

      {/* PART B: Side-by-Side 2D Engineering Comparison */}
      {diagramOpacity > 0.01 && (
        <AbsoluteFill style={{ opacity: diagramOpacity }}>
          <CameraStage
            keyframes={[
              { frame: 140, x: 0, y: 12, zoom: 1.0 },
              { frame: 360, x: 12, y: 0, zoom: 1.03 },
              { frame: duration, x: -18, y: -12, zoom: 1.07 },
            ]}
          >
            <ParallaxLayer depth={0.2} baseScale={1.06}>
              <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
                <StudioSvgDefs prefix="c4" />
                <rect width="1920" height="1080" fill="url(#c4-sky-dusk)" />
                <rect width="1920" height="1080" fill="url(#c4-grid)" />
              </svg>
            </ParallaxLayer>

            <ParallaxLayer depth={1.0}>
              <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
                <StudioSvgDefs prefix="c4h" />

                {/* LEFT PANEL: Millau Viaduct (Cable-Stayed) */}
                <g opacity={0.35 + 0.65 * millauReveal}>
                  <rect
                    x="95"
                    y="240"
                    width="820"
                    height="620"
                    rx="24"
                    fill="rgba(7, 17, 33, 0.72)"
                    stroke="rgba(56, 189, 248, 0.4)"
                    strokeWidth="2.5"
                  />
                  <text x="505" y="294" textAnchor="middle" fill="#7dd3fc" fontSize="20" fontWeight="800" letterSpacing="0.14em">
                    MILLAU VIADUCT • CABLE-STAYED
                  </text>

                  {/* Pier & Pylon */}
                  <polygon points="480,810 530,810 520,625 490,625" fill="url(#c4h-concrete-light)" />
                  <rect x="160" y="610" width="690" height="18" rx="4" fill="url(#c4h-steel-deck)" />
                  <polygon points="492,610 518,610 508,355 502,355" fill="url(#c4h-steel-pylon)" />

                  {/* Diagonal cables directly from pylon to deck */}
                  {[-270, -210, -150, -90, 90, 150, 210, 270].map((dx, i) => {
                    const ay = 375 + Math.abs(i - 3.5) * 18;
                    const len = Math.hypot(dx, 610 - ay);
                    return (
                      <g key={dx}>
                        <line
                          x1="505"
                          y1={ay}
                          x2={505 + dx}
                          y2="610"
                          stroke="#38bdf8"
                          strokeWidth="3.5"
                          strokeDasharray={len}
                          strokeDashoffset={len * (1 - millauReveal)}
                        />
                        {millauReveal > 0.7 && (
                          <line
                            x1={505 + dx}
                            y1="610"
                            x2="505"
                            y2={ay}
                            stroke="#22d3ee"
                            strokeWidth="3"
                            strokeDasharray="12 20"
                            strokeDashoffset={dashFlow}
                          />
                        )}
                      </g>
                    );
                  })}
                  <text x="505" y="750" textAnchor="middle" fill="#cbd5e1" fontSize="22" fontWeight="600">
                    Diagonal cables connect pylon → deck
                  </text>
                </g>

                {/* RIGHT PANEL: 1915 Çanakkale Bridge (Suspension) */}
                <g filter="url(#c4h-shadow)">
                  <rect
                    x="980"
                    y="240"
                    width="845"
                    height="620"
                    rx="24"
                    fill="rgba(7, 17, 33, 0.8)"
                    stroke="#ef4444"
                    strokeWidth="2.5"
                  />
                  <text x="1402" y="294" textAnchor="middle" fill="#fca5a5" fontSize="20" fontWeight="800" letterSpacing="0.14em">
                    1915 ÇANAKKALE • SUSPENSION
                  </text>

                  {/* Two red & white towers */}
                  {[1200, 1605].map((tx) => (
                    <g key={tx}>
                      <rect x={tx - 16} y="355" width="32" height="125" rx="3" fill="url(#c4h-tower-crimson)" />
                      <rect x={tx - 17} y="480" width="34" height="130" fill="url(#c4h-tower-white)" />
                      <rect x={tx - 19} y="610" width="38" height="200" fill="url(#c4h-tower-crimson)" />
                    </g>
                  ))}

                  {/* Road deck */}
                  <rect x="1030" y="610" width="745" height="18" rx="4" fill="url(#c4h-steel-deck)" />

                  {/* Vertical hanger cables hanging from parabolic main cable */}
                  {[1090, 1140, 1255, 1305, 1355, 1402, 1450, 1500, 1550, 1665, 1715].map(
                    (hx) => {
                      let cy = 610;
                      if (hx < 1200) {
                        const t = (hx - 1030) / 170;
                        const u = 1 - t;
                        cy = u * u * 612 + 2 * u * t * 525 + t * t * 358;
                      } else if (hx > 1605) {
                        const t = (hx - 1605) / 170;
                        const u = 1 - t;
                        cy = u * u * 358 + 2 * u * t * 525 + t * t * 612;
                      } else {
                        const t = (hx - 1200) / 405;
                        const u = 1 - t;
                        cy = u * u * 358 + 2 * u * t * 808 + t * t * 358;
                      }
                      const len = Math.max(0, 610 - cy);
                      return (
                        <g key={hx}>
                          <line
                            x1={hx}
                            y1={cy}
                            x2={hx}
                            y2={cy + len * hangerReveal}
                            stroke="#7dd3fc"
                            strokeWidth="3"
                          />
                          {hangerReveal > 0.65 && (
                            <line
                              x1={hx}
                              y1="610"
                              x2={hx}
                              y2={cy}
                              stroke="#38bdf8"
                              strokeWidth="3"
                              strokeDasharray="10 16"
                              strokeDashoffset={dashFlow}
                            />
                          )}
                        </g>
                      );
                    }
                  )}

                  {/* Enormous parabolic main cable over towers */}
                  <path
                    d="M 1030 612 Q 1115 525 1200 358 Q 1402 808 1605 358 Q 1690 525 1775 612"
                    stroke="#fbbf24"
                    strokeWidth="7.5"
                    fill="none"
                    strokeDasharray="1200"
                    strokeDashoffset={1200 * (1 - mainCableReveal)}
                    filter="url(#c4h-glow)"
                  />

                  <SvgCalloutPin
                    startFrame={260}
                    targetX={1402}
                    targetY={583}
                    elbowX={1402}
                    elbowY={460}
                    boxX={1272}
                    boxY={388}
                    boxWidth={260}
                    label="ENORMOUS MAIN CABLE"
                    sublabel="Passes over tower saddles"
                    accent="#fbbf24"
                  />
                  <SvgCalloutPin
                    startFrame={355}
                    targetX={1500}
                    targetY={558}
                    elbowX={1530}
                    elbowY={690}
                    boxX={1255}
                    boxY={690}
                    boxWidth={300}
                    label="VERTICAL HANGERS"
                    sublabel="Hang down to support road deck"
                    accent="#38bdf8"
                  />
                </g>
              </svg>
            </ParallaxLayer>

            <ParallaxLayer depth={1.08}>
              <CenteredEditorialHeader
                kicker="Engineering Comparison"
                title="Cable-Stayed vs Suspension Bridge"
                highlightText="Suspension"
                accentColor={STUDIO_THEME.colors.amberGold}
              />
            </ParallaxLayer>
          </CameraStage>
        </AbsoluteFill>
      )}
    </SceneTransitionShell>
  );
};
