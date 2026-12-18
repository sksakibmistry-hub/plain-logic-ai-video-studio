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
 * Scene 4: Part A (0-125f) Real aerial photo of Artificial Island portal (hzmb-island.jpg);
 *          Part B (108-522f) Colourful 2D Underwater Cutaway Cross-Section:
 *          Large cargo ship crossing above while traffic drives -46m below sea level inside
 *          the concrete immersed tube tunnel.
 */
export const UnderwaterTunnelScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cutawayOpacity = interpolate(frame, [108, 146], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const islandOpacity = 1 - cutawayOpacity;
  const islandZoom = interpolate(frame, [0, 140], [1.0, 1.1]);
  const diveArrowPulse = Math.sin(frame * 0.2) * 8;

  const localF = Math.max(0, frame - 118);
  const shipX = interpolate(localF, [20, 390], [1480, 360], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const depthProgress = interpolate(localF, [205, 310], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const depthMeters = useAnimatedMetric(118 + 205, 118 + 310, 0, 46);
  const trafficDash = -(frame * 5.5);
  const waveShift = Math.sin(frame * 0.08) * 22;

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      {/* PART A: Real Aerial Artificial Island Portal */}
      {islandOpacity > 0.01 && (
        <AbsoluteFill style={{ opacity: islandOpacity }}>
          <CameraStage
            keyframes={[
              { frame: 0, x: -10, y: 8, zoom: 1.02 },
              { frame: 145, x: 10, y: -8, zoom: 1.08 },
            ]}
          >
            <ParallaxLayer depth={0.3} baseScale={1.12}>
              <Img
                src={staticFile("images/hzmb-island.jpg")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: "blur(26px) brightness(0.42)",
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
                  top: 165,
                  width: 530,
                  height: 730,
                  borderRadius: 28,
                  overflow: "hidden",
                  border: "2.5px solid rgba(34, 211, 238, 0.55)",
                  boxShadow: "0 26px 68px rgba(2, 6, 23, 0.8)",
                }}
              >
                <Img
                  src={staticFile("images/hzmb-island.jpg")}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transform: `scale(${islandZoom})`,
                  }}
                />
              </div>

              <div
                style={{
                  position: "absolute",
                  right: 130,
                  top: 310,
                  width: 980,
                  background: STUDIO_THEME.colors.slateCard,
                  border: "2px solid rgba(34, 211, 238, 0.5)",
                  borderRadius: 26,
                  padding: "42px 48px",
                  boxShadow: "0 24px 60px rgba(2, 6, 23, 0.65)",
                }}
              >
                <div
                  style={{
                    fontSize: 16,
                    fontWeight: 800,
                    letterSpacing: "0.22em",
                    color: "#22d3ee",
                    textTransform: "uppercase",
                  }}
                >
                  Artificial Island Transition
                </div>
                <div
                  style={{
                    fontSize: 52,
                    fontWeight: 900,
                    color: "#ffffff",
                    marginTop: 12,
                    lineHeight: 1.12,
                  }}
                >
                  Highway Dives Beneath the Ocean
                </div>
                <div
                  style={{
                    fontSize: 25,
                    color: "#cbd5e1",
                    marginTop: 18,
                    lineHeight: 1.4,
                  }}
                >
                  Traffic enters the man-made island portal and descends straight into an immersed seabed tunnel.
                </div>
                <div
                  style={{
                    marginTop: 26,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 12,
                    color: "#fbbf24",
                    fontSize: 22,
                    fontWeight: 800,
                    transform: `translateY(${diveArrowPulse}px)`,
                  }}
                >
                  ▼ DESCENDING BELOW SEA LEVEL
                </div>
              </div>
            </ParallaxLayer>

            <ParallaxLayer depth={1.08}>
              <CenteredEditorialHeader
                kicker="Engineering Twist"
                title="Going Underwater"
                highlightText="Underwater"
                accentColor="#22d3ee"
              />
            </ParallaxLayer>
          </CameraStage>
        </AbsoluteFill>
      )}

      {/* PART B: Colourful 2D Immersed Tunnel & Overhead Shipping Channel Cutaway */}
      {cutawayOpacity > 0.01 && (
        <AbsoluteFill style={{ opacity: cutawayOpacity }}>
          <CameraStage
            keyframes={[
              { frame: 118, x: 0, y: 12, zoom: 1.0 },
              { frame: 290, x: 0, y: -4, zoom: 1.04 },
              { frame: duration, x: 0, y: -18, zoom: 1.08 },
            ]}
          >
            <ParallaxLayer depth={0.2} baseScale={1.06}>
              <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
                <StudioSvgDefs prefix="hz4" />
                {/* Sky above sea */}
                <rect width="1920" height="440" fill="url(#hz4-sky-day)" />
                {/* Deep ocean layer */}
                <rect x="0" y="440" width="1920" height="390" fill="url(#hz4-sea-strait)" />
              </svg>
            </ParallaxLayer>

            <ParallaxLayer depth={1.0}>
              <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
                <StudioSvgDefs prefix="hz4h" />

                {/* Sea level dashed reference line */}
                <line
                  x1="0"
                  y1="440"
                  x2="1920"
                  y2="440"
                  stroke="#7dd3fc"
                  strokeWidth="3"
                />
                <g transform={`translate(${waveShift}, 0)`} opacity="0.45">
                  <path
                    d="M -60 440 Q 120 426, 300 440 T 660 440 T 1020 440 T 1380 440 T 1740 440 T 2040 440"
                    stroke="#e0f2fe"
                    strokeWidth="4"
                    fill="none"
                  />
                </g>

                {/* LARGE CONTAINER SHIP SAILING OVER THE TUNNEL */}
                <g transform={`translate(${shipX}, 440)`} filter="url(#hz4h-shadow)">
                  {/* Hull */}
                  <polygon points="-180,-42 175,-42 145,16 -160,16" fill="#991b1b" stroke="#fecaca" strokeWidth="2" />
                  <rect x="-170" y="-58" width="335" height="18" fill="#1e293b" />
                  {/* Colourful shipping containers */}
                  <rect x="-140" y="-92" width="52" height="34" rx="2" fill="#0284c7" stroke="#bae6fd" strokeWidth="1.5" />
                  <rect x="-84" y="-92" width="52" height="34" rx="2" fill="#d97706" stroke="#fde68a" strokeWidth="1.5" />
                  <rect x="-28" y="-92" width="52" height="34" rx="2" fill="#059669" stroke="#a7f3d0" strokeWidth="1.5" />
                  <rect x="-112" y="-126" width="52" height="34" rx="2" fill="#dc2626" stroke="#fecaca" strokeWidth="1.5" />
                  <rect x="-56" y="-126" width="52" height="34" rx="2" fill="#0284c7" stroke="#bae6fd" strokeWidth="1.5" />
                  {/* Bridge & Funnel */}
                  <rect x="75" y="-140" width="56" height="82" rx="4" fill="#f8fafc" />
                  <rect x="85" y="-126" width="36" height="16" fill="#0f172a" />
                  <rect x="136" y="-110" width="18" height="52" fill="#ef4444" />
                </g>

                {/* Seabed silt & bedrock trench */}
                <path
                  d="M 0 740 L 420 740 L 560 805 L 1360 805 L 1500 740 L 1920 740 L 1920 1080 L 0 1080 Z"
                  fill="#451a03"
                />
                <path
                  d="M 0 770 L 420 770 L 560 835 L 1360 835 L 1500 770 L 1920 770 L 1920 1080 L 0 1080 Z"
                  fill="#1c1917"
                />

                {/* Left & Right Artificial Island Portals */}
                <g filter="url(#hz4h-shadow)">
                  <polygon points="40,740 420,740 375,415 80,415" fill="#94a3b8" />
                  <rect x="70" y="400" width="315" height="22" rx="4" fill="#475569" />
                  <polygon points="1500,740 1880,740 1840,415 1545,415" fill="#94a3b8" />
                  <rect x="1535" y="400" width="315" height="22" rx="4" fill="#475569" />
                </g>

                {/* Sea Bridge viaduct approaches */}
                <rect x="0" y="388" width="150" height="14" fill="#e2e8f0" />
                <rect x="1770" y="388" width="150" height="14" fill="#e2e8f0" />

                {/* IMMERSED CONCRETE TUNNEL TUBE (-46 m below sea level) */}
                <g filter="url(#hz4h-shadow)">
                  {/* Outer concrete casing */}
                  <path
                    d="M 210 415 Q 350 420, 480 650 Q 540 755, 650 765 L 1270 765 Q 1380 755, 1440 650 Q 1570 420, 1710 415 L 1710 475 Q 1590 480, 1485 685 Q 1410 820, 1270 820 L 650 820 Q 510 820, 435 685 Q 330 480, 210 475 Z"
                    fill="#cbd5e1"
                    stroke="#38bdf8"
                    strokeWidth="3"
                  />
                  {/* Inner illuminated roadway bore */}
                  <path
                    d="M 210 432 Q 345 438, 470 660 Q 535 775, 650 780 L 1270 780 Q 1385 775, 1450 660 Q 1575 438, 1710 432 L 1710 462 Q 1585 466, 1472 678 Q 1400 802, 1270 802 L 650 802 Q 520 802, 448 678 Q 335 466, 210 462 Z"
                    fill="#0f172a"
                  />
                  {/* Flowing traffic lights inside tunnel */}
                  <path
                    d="M 220 447 Q 340 452, 460 668 Q 528 790, 650 790 L 1270 790 Q 1392 790, 1460 668 Q 1580 452, 1700 447"
                    stroke="#fbbf24"
                    strokeWidth="5"
                    strokeDasharray="16 28"
                    strokeDashoffset={trafficDash}
                    fill="none"
                    filter="url(#hz4h-glow)"
                  />
                </g>

                {/* Vertical -46 m Depth Ruler from Sea Surface (y=440) down to Tunnel Floor (y=802) */}
                {depthProgress > 0.02 && (
                  <g opacity={depthProgress}>
                    <line
                      x1="960"
                      y1="440"
                      x2="960"
                      y2={440 + 362 * depthProgress}
                      stroke="#fbbf24"
                      strokeWidth="4.5"
                      strokeDasharray="8 8"
                      filter="url(#hz4h-glow)"
                    />
                    <circle cx="960" cy="440" r="7" fill="#fbbf24" />
                    <circle cx="960" cy={440 + 362 * depthProgress} r="7" fill="#fbbf24" />

                    <rect
                      x="1000"
                      y="555"
                      width="305"
                      height="86"
                      rx="16"
                      fill="rgba(7, 17, 33, 0.94)"
                      stroke="#fbbf24"
                      strokeWidth="2.5"
                    />
                    <text x="1152" y="588" textAnchor="middle" fill="#fde68a" fontSize="14" fontWeight="800" letterSpacing="0.14em">
                      DEEPEST POINT
                    </text>
                    <text x="1152" y="625" textAnchor="middle" fill="#ffffff" fontSize="32" fontWeight="900">
                      -{depthMeters} m BELOW SEA
                    </text>
                  </g>
                )}

                <SvgCalloutPin
                  startFrame={118 + 30}
                  targetX={860}
                  targetY={390}
                  elbowX={780}
                  elbowY={275}
                  boxX={490}
                  boxY={248}
                  boxWidth={280}
                  label="SHIPPING CHANNEL"
                  sublabel="Large vessels pass freely above"
                  accent="#38bdf8"
                />
                <SvgCalloutPin
                  startFrame={118 + 100}
                  targetX={720}
                  targetY={790}
                  elbowX={590}
                  elbowY={690}
                  boxX={270}
                  boxY={664}
                  boxWidth={310}
                  label="IMMERSED TUNNEL"
                  sublabel="Concrete tubes sunk into seabed"
                  accent="#22d3ee"
                />
              </svg>
            </ParallaxLayer>

            <ParallaxLayer depth={1.08}>
              <CenteredEditorialHeader
                kicker="Subsea Engineering"
                title="Immersed Tunnel Beneath the Ships"
                highlightText="Immersed Tunnel"
                accentColor={STUDIO_THEME.colors.electricCyan}
              />
            </ParallaxLayer>
          </CameraStage>
        </AbsoluteFill>
      )}
    </SceneTransitionShell>
  );
};

/**
 * Scene 5: Combined megastructure finale using the second half of hzmb-aerial.mp4
 * showing the sweeping cable-stayed section + engineering summary strip.
 */
export const CombinedEngineeringFinaleScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const summaryPop = spring({
    frame: frame - 14,
    fps,
    config: { damping: 16, stiffness: 105 },
  });

  const stats = [
    { label: "Total Length", value: "55,000 m", color: "#fbbf24" },
    { label: "Structure", value: "Bridges + Islands", color: "#38bdf8" },
    { label: "Max Tunnel Depth", value: "-46 m", color: "#22d3ee" },
  ];

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={16} fadeOutFrames={18}>
      <CameraStage
        keyframes={[
          { frame: 0, x: -10, y: 6, zoom: 1.02 },
          { frame: duration, x: 10, y: -6, zoom: 1.08 },
        ]}
      >
        <ParallaxLayer depth={0.25} baseScale={1.1}>
          <OffthreadVideo
            src={staticFile("videos/hzmb-aerial.mp4")}
            muted
            startFrom={240}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "blur(26px) brightness(0.4) saturate(1.25)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(125deg, rgba(7,17,33,0.9) 0%, rgba(14,116,144,0.28) 55%, rgba(7,17,33,0.8) 100%)",
            }}
          />
        </ParallaxLayer>

        <ParallaxLayer depth={1.0}>
          {/* Left: Clean summary architecture cards */}
          <div
            style={{
              position: "absolute",
              left: 118,
              top: 225,
              width: 960,
              opacity: summaryPop,
              transform: `translateY(${(1 - summaryPop) * 26}px)`,
            }}
          >
            <div
              style={{
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#7dd3fc",
                marginBottom: 14,
              }}
            >
              One Complete Solution
            </div>
            <div
              style={{
                fontSize: 64,
                fontWeight: 900,
                color: "#ffffff",
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
              }}
            >
              Different Structures,
              <br />
              <span style={{ color: "#fbbf24" }}>Seamless Crossing</span>
            </div>

            <div
              style={{
                display: "flex",
                gap: 20,
                marginTop: 38,
              }}
            >
              {stats.map((s) => (
                <div
                  key={s.label}
                  style={{
                    flex: 1,
                    background: STUDIO_THEME.colors.slateCard,
                    border: `2px solid ${s.color}`,
                    borderRadius: 18,
                    padding: "20px 24px",
                  }}
                >
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 800,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: s.color,
                    }}
                  >
                    {s.label}
                  </div>
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 900,
                      color: "#ffffff",
                      marginTop: 6,
                    }}
                  >
                    {s.value}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: 36,
                display: "inline-block",
                padding: "10px 24px",
                borderRadius: 999,
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                border: "1.5px solid rgba(255, 255, 255, 0.2)",
                color: "#e2e8f0",
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: "0.24em",
              }}
            >
              PLAIN LOGIC
            </div>
          </div>

          {/* Right: Second half of aerial drone flight over cable-stayed towers */}
          <div
            style={{
              position: "absolute",
              right: 120,
              top: 110,
              width: 540,
              height: 755,
              borderRadius: 28,
              overflow: "hidden",
              border: "2.5px solid rgba(56, 189, 248, 0.5)",
              boxShadow: "0 28px 70px rgba(2, 6, 23, 0.8)",
            }}
          >
            <OffthreadVideo
              src={staticFile("videos/hzmb-aerial.mp4")}
              muted
              startFrom={240}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};
