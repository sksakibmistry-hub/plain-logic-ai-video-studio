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
 * Scene 4: 430 m Canyon Span Scale — Colourful 2D cliff-to-cliff elevation
 * revealing the full 430 m bridge span across the Zhangjiajie Grand Canyon.
 */
export const Span430Scene: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const spanDraw = interpolate(frame, [26, 165], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const spanMeters = useAnimatedMetric(26, 165, 0, 430);
  const cloudDrift = interpolate(frame, [0, duration], [-45, 45]);

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 0, y: 14, zoom: 1.04 },
          { frame: duration, x: 0, y: -10, zoom: 0.98 },
        ]}
      >
        <ParallaxLayer depth={0.2} baseScale={1.08}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="zjj4" />
            <rect width="1920" height="1080" fill="url(#zjj4-sky-day)" />
            <g transform={`translate(${cloudDrift}, 0)`} opacity="0.32">
              <ellipse cx="460" cy="210" rx="200" ry="42" fill="#ffffff" />
              <ellipse cx="1420" cy="240" rx="220" ry="44" fill="#ffffff" />
            </g>
          </svg>
        </ParallaxLayer>

        {/* Distant Zhangjiajie sandstone karst pillars */}
        <ParallaxLayer depth={0.45} baseScale={1.06}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="zjj4f" />
            <path
              d="M 520 920 L 545 470 L 615 460 L 635 920 Z"
              fill="url(#zjj4f-hill-far)"
              opacity="0.72"
            />
            <path
              d="M 880 940 L 905 510 L 985 495 L 1005 940 Z"
              fill="url(#zjj4f-hill-far)"
              opacity="0.65"
            />
            <path
              d="M 1290 920 L 1310 450 L 1385 440 L 1405 920 Z"
              fill="url(#zjj4f-hill-far)"
              opacity="0.72"
            />
          </svg>
        </ParallaxLayer>

        {/* Hero Canyon Cliffs & 430 m Glass Bridge */}
        <ParallaxLayer depth={1.0}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="zjj4h" />

            {/* Left & Right sheer canyon cliffs */}
            <g filter="url(#zjj4h-shadow)">
              <path d="M -40 380 L 320 380 L 420 620 L 520 900 L -40 1080 Z" fill="url(#zjj4h-hill-warm)" />
              <path d="M 1960 380 L 1600 380 L 1500 620 L 1400 900 L 1960 1080 Z" fill="url(#zjj4h-hill-mid)" />
              <path d="M 380 885 Q 960 935, 1540 885 L 1960 1080 L -40 1080 Z" fill="#064e3b" />
            </g>

            {/* Cliff-edge anchor towers */}
            <rect x="275" y="290" width="38" height="100" rx="5" fill="#cbd5e1" />
            <rect x="1607" y="290" width="38" height="100" rx="5" fill="#cbd5e1" />

            {/* Suspension cables & vertical hangers */}
            <path
              d="M 294 295 Q 960 445 1626 295"
              stroke="#ffffff"
              strokeWidth="6"
              fill="none"
            />
            {Array.from({ length: 19 }).map((_, idx) => {
              const x = 350 + idx * 68;
              const t = (x - 294) / (1626 - 294);
              const u = 1 - t;
              const cy = u * u * 295 + 2 * u * t * 445 + t * t * 295;
              return (
                <line
                  key={x}
                  x1={x}
                  y1={cy}
                  x2={x}
                  y2="395"
                  stroke="#bae6fd"
                  strokeWidth="2.4"
                />
              );
            })}

            {/* Translucent glass bridge deck */}
            <rect
              x="294"
              y="390"
              width="1332"
              height="18"
              rx="5"
              fill="#a5f3fc"
              stroke="#ffffff"
              strokeWidth="2.5"
            />

            {/* Animated 430 m Span Ruler */}
            <g opacity={Math.min(1, spanDraw * 2)}>
              <line x1="294" y1="450" x2="294" y2="540" stroke="#fbbf24" strokeWidth="3" strokeDasharray="6 6" />
              <line x1="1626" y1="450" x2="1626" y2="540" stroke="#fbbf24" strokeWidth="3" strokeDasharray="6 6" />
              <line
                x1="294"
                y1="505"
                x2={294 + 1332 * spanDraw}
                y2="505"
                stroke="#fbbf24"
                strokeWidth="6"
                filter="url(#zjj4h-glow)"
              />
              <rect
                x="770"
                y="462"
                width="380"
                height="86"
                rx="18"
                fill="rgba(7, 17, 33, 0.94)"
                stroke="#fbbf24"
                strokeWidth="3"
              />
              <text x="960" y="494" textAnchor="middle" fill="#fde68a" fontSize="15" fontWeight="800" letterSpacing="0.16em">
                TOTAL CANYON SPAN
              </text>
              <text x="960" y="534" textAnchor="middle" fill="#ffffff" fontSize="38" fontWeight="900">
                {spanMeters} m
              </text>
            </g>
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Full Canyon Crossing"
            title="Stretching 430 Metres Across"
            highlightText="430 Metres"
            accentColor={STUDIO_THEME.colors.amberGold}
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 5: Suspension Cable System (zjj-deck-visitors.jpg + 2D force-flow overlay).
 */
export const ZjjSuspensionScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const photoZoom = interpolate(frame, [0, duration], [1.0, 1.09]);
  const dashFlow = -(frame * 4.5);

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: -10, y: 8, zoom: 1.02 },
          { frame: duration, x: 10, y: -6, zoom: 1.07 },
        ]}
      >
        <ParallaxLayer depth={0.28} baseScale={1.12}>
          <Img
            src={staticFile("images/zjj-deck-visitors.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "blur(26px) brightness(0.4)",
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
          {/* Left: Real vertical canyon deck & splayed suspension cables photo */}
          <div
            style={{
              position: "absolute",
              left: 120,
              top: 170,
              width: 520,
              height: 715,
              borderRadius: 28,
              overflow: "hidden",
              border: "2.5px solid rgba(56, 189, 248, 0.5)",
              boxShadow: "0 26px 68px rgba(2, 6, 23, 0.8)",
            }}
          >
            <Img
              src={staticFile("images/zjj-deck-visitors.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `scale(${photoZoom})`,
              }}
            />
          </div>

          {/* Right: Top-down + Elevation Suspension Cable System Diagram */}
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
              background: "rgba(7, 17, 33, 0.9)",
              boxShadow: "0 24px 60px rgba(2, 6, 23, 0.65)",
            }}
          >
            <svg width="1030" height="675" viewBox="0 0 1030 675" fill="none">
              <StudioSvgDefs prefix="zjj5" />
              <rect width="1030" height="675" fill="url(#zjj5-grid)" />

              {/* Left & Right cliff piers */}
              <rect x="115" y="185" width="32" height="190" rx="5" fill="#94a3b8" />
              <rect x="885" y="185" width="32" height="190" rx="5" fill="#94a3b8" />

              {/* Glass deck */}
              <rect x="130" y="340" width="770" height="20" rx="4" fill="#a5f3fc" stroke="#ffffff" strokeWidth="2" />

              {/* Main suspension cable with flowing tension pulses */}
              <path d="M 131 190 Q 515 395 899 190" stroke="#fbbf24" strokeWidth="6" fill="none" />
              <path
                d="M 131 190 Q 515 395 899 190"
                stroke="#fde68a"
                strokeWidth="5"
                strokeDasharray="16 24"
                strokeDashoffset={dashFlow}
                fill="none"
                filter="url(#zjj5-glow)"
              />

              {/* Vertical hangers */}
              {[210, 285, 360, 435, 515, 595, 670, 745, 820].map((x) => {
                const t = (x - 131) / (899 - 131);
                const u = 1 - t;
                const cy = u * u * 190 + 2 * u * t * 395 + t * t * 190;
                return (
                  <g key={x}>
                    <line x1={x} y1={cy} x2={x} y2="340" stroke="#38bdf8" strokeWidth="3" />
                    <line
                      x1={x}
                      y1="340"
                      x2={x}
                      y2={cy}
                      stroke="#7dd3fc"
                      strokeWidth="3"
                      strokeDasharray="8 14"
                      strokeDashoffset={dashFlow}
                    />
                  </g>
                );
              })}

              <SvgCalloutPin
                startFrame={14}
                targetX={515}
                targetY={292}
                elbowX={430}
                elbowY={155}
                boxX={155}
                boxY={128}
                boxWidth={265}
                label="MAIN CABLES"
                sublabel="Anchored into canyon rock"
                accent="#fbbf24"
              />
              <SvgCalloutPin
                startFrame={42}
                targetX={670}
                targetY={315}
                elbowX={720}
                elbowY={455}
                boxX={610}
                boxY={455}
                boxWidth={315}
                label="SUSPENSION HANGERS"
                sublabel="Keep glass deck level & stable"
                accent="#38bdf8"
              />
            </svg>
          </div>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Structural System"
            title="Cables & Suspension Structure"
            highlightText="Cables"
            accentColor={STUDIO_THEME.colors.skyBlue}
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 6: Closing Finale — "Experience the canyon from a completely different perspective."
 */
export const ZjjFinaleScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const outroPop = spring({
    frame: frame - 28,
    fps,
    config: { damping: 16, stiffness: 100 },
  });

  const stats = [
    { label: "Canyon Drop", value: "~300 m", color: "#22d3ee" },
    { label: "Total Length", value: "430 m", color: "#fbbf24" },
    { label: "Design", value: "Glass Suspension", color: "#38bdf8" },
  ];

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={16} fadeOutFrames={18}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 0, y: 8, zoom: 1.04 },
          { frame: duration, x: 0, y: -8, zoom: 1.12 },
        ]}
      >
        <ParallaxLayer depth={0.6} baseScale={1.08}>
          <Img
            src={staticFile("images/zjj-wide-glass.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 45%",
              filter: "saturate(1.16) contrast(1.06)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(7,17,33,0.58) 0%, rgba(7,17,33,0.22) 48%, rgba(7,17,33,0.86) 100%)",
            }}
          />
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Plain Logic"
            title="A Completely New Perspective"
            highlightText="New Perspective"
            accentColor={STUDIO_THEME.colors.amberGold}
            opacity={outroPop}
          />

          <div
            style={{
              position: "absolute",
              bottom: 185,
              left: 240,
              right: 240,
              display: "flex",
              gap: 24,
              opacity: outroPop,
              transform: `translateY(${(1 - outroPop) * 24}px)`,
            }}
          >
            {stats.map((s) => (
              <div
                key={s.label}
                style={{
                  flex: 1,
                  background: STUDIO_THEME.colors.slateCard,
                  border: `2px solid ${s.color}`,
                  borderRadius: 20,
                  padding: "20px 26px",
                  textAlign: "center",
                  boxShadow: "0 18px 46px rgba(2, 6, 23, 0.65)",
                }}
              >
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: s.color,
                  }}
                >
                  {s.label}
                </div>
                <div
                  style={{
                    fontSize: 36,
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
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};
