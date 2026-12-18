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
import { CenteredEditorialHeader } from "../../studio2d/primitives";
import { EASE_OUT_EXPO, STUDIO_THEME } from "../../studio2d/theme";

/**
 * Scene 5: Dardanelles Strait 2D Geographical Map —
 * Phase A (0-165f): Slow ferry crossings between Europe & Asia;
 * Phase B (150-462f): Direct bridge connection reducing crossing time to ~6 minutes.
 */
export const DardanellesCrossingScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ferryOffset = interpolate(frame, [0, 175], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bridgeSnap = spring({
    frame: frame - 155,
    fps,
    config: { damping: 16, stiffness: 95 },
  });
  const trafficPhase = Math.max(0, frame - 180);
  const sixMinPop = spring({
    frame: frame - 295,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const ferryX = interpolate(ferryOffset, [0, 1], [670, 1180]);
  const ferryY = interpolate(ferryOffset, [0, 1], [460, 625]);
  const ferryFade = interpolate(frame, [148, 185], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 14, y: 12, zoom: 1.0 },
          { frame: 180, x: 0, y: 0, zoom: 1.06 },
          { frame: duration, x: -16, y: -12, zoom: 1.1 },
        ]}
      >
        {/* Depth 0.25: Dardanelles Strait water */}
        <ParallaxLayer depth={0.25} baseScale={1.08}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="c5" />
            <rect width="1920" height="1080" fill="url(#c5-sea-strait)" />
            <rect width="1920" height="1080" fill="url(#c5-grid)" />
            {/* Sea current ripples */}
            <path
              d="M 520 960 Q 790 660, 960 520 T 1420 140"
              stroke="rgba(125, 211, 252, 0.16)"
              strokeWidth="90"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </ParallaxLayer>

        {/* Depth 0.85: Europe (Gallipoli) & Asia (Anatolia) Landmasses */}
        <ParallaxLayer depth={0.85} baseScale={1.04}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="c5l" />

            {/* EUROPEAN SIDE (Top-Left: Gallipoli Peninsula) */}
            <g filter="url(#c5l-shadow)">
              <path
                d="M -80 -60 L 1160 -60 Q 1080 120, 940 245 Q 800 370, 745 505 Q 685 630, 505 745 Q 320 845, -80 940 Z"
                fill="url(#c5l-hill-warm)"
                stroke="#86efac"
                strokeWidth="3"
              />
              {/* Approach highway on European side */}
              <path
                d="M 220 265 Q 480 390, 735 505"
                stroke="#334155"
                strokeWidth="16"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 220 265 Q 480 390, 735 505"
                stroke="#cbd5e1"
                strokeWidth="2"
                strokeDasharray="12 12"
                fill="none"
              />
            </g>

            {/* ASIAN SIDE (Bottom-Right: Anatolia) */}
            <g filter="url(#c5l-shadow)">
              <path
                d="M 2000 180 Q 1580 310, 1410 465 Q 1245 615, 1185 680 Q 1020 830, 740 1140 L 2000 1140 Z"
                fill="url(#c5l-hill-mid)"
                stroke="#86efac"
                strokeWidth="3"
              />
              {/* Approach highway on Asian side */}
              <path
                d="M 1210 660 Q 1480 760, 1740 835"
                stroke="#334155"
                strokeWidth="16"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 1210 660 Q 1480 760, 1740 835"
                stroke="#cbd5e1"
                strokeWidth="2"
                strokeDasharray="12 12"
                fill="none"
              />
            </g>

            {/* Continent Labels */}
            <g>
              <rect x="210" y="340" width="290" height="68" rx="14" fill="rgba(7,17,33,0.88)" stroke="#38bdf8" strokeWidth="2" />
              <text x="355" y="369" textAnchor="middle" fill="#7dd3fc" fontSize="14" fontWeight="800" letterSpacing="0.16em">
                GALLIPOLI PENINSULA
              </text>
              <text x="355" y="397" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="900">
                EUROPEAN SIDE
              </text>

              <rect x="1410" y="680" width="290" height="68" rx="14" fill="rgba(7,17,33,0.88)" stroke="#fbbf24" strokeWidth="2" />
              <text x="1555" y="709" textAnchor="middle" fill="#fde68a" fontSize="14" fontWeight="800" letterSpacing="0.16em">
                ANATOLIA
              </text>
              <text x="1555" y="737" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="900">
                ASIAN SIDE
              </text>
            </g>

            <text
              x="1055"
              y="335"
              fill="#bae6fd"
              fontSize="22"
              fontWeight="800"
              letterSpacing="0.2em"
              opacity="0.7"
              transform="rotate(-38 1055 335)"
            >
              DARDANELLES STRAIT
            </text>

            {/* PHASE A: Slow Ferries */}
            {ferryFade > 0.02 && (
              <g opacity={ferryFade}>
                <path
                  d="M 670 460 Q 920 535, 1180 625"
                  stroke="#fbbf24"
                  strokeWidth="3.5"
                  strokeDasharray="10 10"
                  fill="none"
                />
                {/* Stylized Ferry Icon */}
                <g transform={`translate(${ferryX}, ${ferryY}) rotate(18)`}>
                  <polygon points="-28,-8 22,-8 34,0 22,10 -28,10" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
                  <rect x="-16" y="-17" width="26" height="9" rx="2" fill="#38bdf8" />
                  <path d="M -38 14 Q -24 8, -10 14" stroke="#bae6fd" strokeWidth="2.5" fill="none" />
                </g>
                <rect x="780" y="380" width="290" height="58" rx="14" fill="rgba(127, 29, 29, 0.92)" stroke="#fb7185" strokeWidth="2" />
                <text x="925" y="416" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="800">
                  FERRY CROSSING: SLOW &amp; QUEUED
                </text>
              </g>
            )}

            {/* PHASE B: Direct 1915 Çanakkale Bridge Link */}
            {bridgeSnap > 0.02 && (
              <g opacity={bridgeSnap}>
                {/* Deck glowing span connecting Europe (735, 505) to Asia (1210, 660) */}
                <line
                  x1="735"
                  y1="505"
                  x2={735 + (1210 - 735) * bridgeSnap}
                  y2={505 + (660 - 505) * bridgeSnap}
                  stroke="#ef4444"
                  strokeWidth="22"
                  strokeLinecap="round"
                />
                <line
                  x1="735"
                  y1="505"
                  x2={735 + (1210 - 735) * bridgeSnap}
                  y2={505 + (660 - 505) * bridgeSnap}
                  stroke="#ffffff"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                {/* Two red tower top markers */}
                <circle cx="885" cy="554" r="14" fill="#ef4444" stroke="#ffffff" strokeWidth="3" />
                <circle cx="1060" cy="611" r="14" fill="#ef4444" stroke="#ffffff" strokeWidth="3" />

                {/* Fast cars gliding across continents */}
                {[0, 0.33, 0.66].map((offset) => {
                  const t = ((trafficPhase * 0.015 + offset) % 1);
                  const cx = 735 + (1210 - 735) * t;
                  const cy = 505 + (660 - 505) * t;
                  return (
                    <circle
                      key={offset}
                      cx={cx}
                      cy={cy}
                      r="7"
                      fill="#fbbf24"
                      filter="url(#c5l-glow)"
                    />
                  );
                })}
              </g>
            )}

            {/* 6-Minute Crossing Badge */}
            {sixMinPop > 0.02 && (
              <g opacity={sixMinPop} transform="translate(975, 420)">
                <rect
                  x="-170"
                  y="-48"
                  width="340"
                  height="96"
                  rx="18"
                  fill="rgba(6, 78, 59, 0.94)"
                  stroke="#34d399"
                  strokeWidth="3"
                />
                <text x="0" y="-10" textAnchor="middle" fill="#a7f3d0" fontSize="15" fontWeight="800" letterSpacing="0.14em">
                  DIRECT ROAD CONNECTION
                </text>
                <text x="0" y="28" textAnchor="middle" fill="#ffffff" fontSize="34" fontWeight="900">
                  ~6 MINUTES
                </text>
              </g>
            )}
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Connecting Two Continents"
            title={frame < 160 ? "Crossing by Ferry" : "Europe to Asia in 6 Minutes"}
            highlightText={frame < 160 ? "Ferry" : "6 Minutes"}
            accentColor={frame < 160 ? "#fb7185" : "#34d399"}
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 6: 1915 Tribute & Turkish Flag Red/White Finale using canakkale-night.jpg.
 */
export const TributeFinaleScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame: frame - 8,
    fps,
    config: { damping: 16, stiffness: 95 },
  });
  const flagReveal = interpolate(frame, [135, 195], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const photoZoom = interpolate(frame, [0, duration], [1.0, 1.09]);

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={16} fadeOutFrames={18}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 10, y: 8, zoom: 1.02 },
          { frame: duration, x: -10, y: -6, zoom: 1.08 },
        ]}
      >
        {/* Atmospheric deep crimson & night backdrop */}
        <ParallaxLayer depth={0.3} baseScale={1.12}>
          <Img
            src={staticFile("images/canakkale-night.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 45%",
              filter: "blur(28px) brightness(0.42) saturate(1.3)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(125deg, rgba(127,29,29,0.52) 0%, rgba(7,17,33,0.88) 65%)",
            }}
          />
        </ParallaxLayer>

        {/* Left: Crisp Night Towers Photo Card */}
        <ParallaxLayer depth={1.0}>
          <div
            style={{
              position: "absolute",
              left: 118,
              top: 110,
              width: 600,
              height: 755,
              borderRadius: 28,
              overflow: "hidden",
              border: "2.5px solid rgba(248, 113, 113, 0.55)",
              boxShadow: "0 28px 70px rgba(2, 6, 23, 0.82)",
              opacity: cardSpring,
              transform: `translateY(${(1 - cardSpring) * 28}px)`,
            }}
          >
            <Img
              src={staticFile("images/canakkale-night.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "52% 45%",
                transform: `scale(${photoZoom})`,
              }}
            />
          </div>

          {/* Right: 1915 Historical Meaning & Turkish Flag Colours Tribute */}
          <div
            style={{
              position: "absolute",
              right: 120,
              top: 195,
              width: 950,
            }}
          >
            <div
              style={{
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#fca5a5",
                marginBottom: 14,
              }}
            >
              Historical Tribute
            </div>
            <div
              style={{
                fontSize: 132,
                fontWeight: 900,
                color: "#ffffff",
                lineHeight: 0.95,
                letterSpacing: "-0.04em",
                textShadow: "0 14px 40px rgba(220, 38, 38, 0.45)",
              }}
            >
              1915
            </div>
            <div
              style={{
                fontSize: 36,
                fontWeight: 700,
                color: "#e2e8f0",
                marginTop: 18,
                lineHeight: 1.3,
              }}
            >
              Commemorating the Çanakkale Campaign
              <br />
              <span style={{ color: "#94a3b8", fontSize: 28 }}>
                First World War • Gallipoli
              </span>
            </div>

            {/* Red & White Turkish Flag Colour Palette Panel */}
            <div
              style={{
                marginTop: 42,
                opacity: flagReveal,
                transform: `translateY(${(1 - flagReveal) * 20}px)`,
                display: "flex",
                alignItems: "center",
                gap: 24,
                backgroundColor: "rgba(7, 17, 33, 0.85)",
                border: "2px solid rgba(255, 255, 255, 0.2)",
                borderRadius: 22,
                padding: "22px 30px",
              }}
            >
              {/* Stylized 2D Turkish Crescent & Star Emblem */}
              <svg width="96" height="64" viewBox="0 0 96 64" fill="none">
                <rect width="96" height="64" rx="10" fill="#E30A17" />
                <circle cx="40" cy="32" r="16" fill="#FFFFFF" />
                <circle cx="44.5" cy="32" r="12.8" fill="#E30A17" />
                <polygon
                  points="62,32 66.5,33.6 64.6,29.1 68.5,26.3 63.8,26.4 62,22 60.2,26.4 55.5,26.3 59.4,29.1 57.5,33.6"
                  fill="#FFFFFF"
                />
              </svg>

              <div>
                <div style={{ fontSize: 25, fontWeight: 800, color: "#ffffff" }}>
                  Red &amp; White Towers
                </div>
                <div style={{ fontSize: 20, color: "#cbd5e1", marginTop: 4 }}>
                  Inspired by the colours of the Turkish flag
                </div>
              </div>
            </div>

            <div
              style={{
                marginTop: 34,
                opacity: flagReveal,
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
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};
