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
 * Scene 1: Sunset Forth Bridge showcase (forth-dusk.jpg) with editorial title lockup.
 */
export const ForthIntroScene: React.FC<{ title: string; duration: number }> = ({
  title,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame: frame - 4,
    fps,
    config: { damping: 16, stiffness: 95 },
  });
  const titleReveal = interpolate(frame, [4, 24], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lineW = interpolate(frame, [10, 42], [0, 320], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const photoZoom = interpolate(frame, [0, duration], [1.0, 1.09]);

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={10} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: -10, y: 6, zoom: 1.02 },
          { frame: duration, x: 10, y: -6, zoom: 1.08 },
        ]}
      >
        <ParallaxLayer depth={0.3} baseScale={1.12}>
          <Img
            src={staticFile("images/forth-dusk.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "blur(28px) brightness(0.45) saturate(1.25)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(125deg, rgba(7,17,33,0.88) 0%, rgba(154,52,18,0.28) 58%, rgba(7,17,33,0.78) 100%)",
            }}
          />
        </ParallaxLayer>

        <ParallaxLayer depth={1.0}>
          <div
            style={{
              position: "absolute",
              left: 112,
              top: 235,
              width: 820,
              opacity: titleReveal,
              transform: `translateY(${(1 - titleReveal) * 24}px)`,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 22px",
                borderRadius: 999,
                backgroundColor: "rgba(234, 88, 12, 0.22)",
                border: "1.5px solid rgba(251, 146, 60, 0.6)",
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#fed7aa",
                marginBottom: 22,
              }}
            >
              Firth of Forth • Scotland
            </div>
            <h1
              style={{
                fontSize: 94,
                fontWeight: 900,
                color: "#ffffff",
                margin: 0,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                textShadow: "0 14px 40px rgba(2, 6, 23, 0.72)",
              }}
            >
              {title}
            </h1>
            <p
              style={{
                fontSize: 30,
                color: "#cbd5e1",
                marginTop: 24,
                lineHeight: 1.4,
                maxWidth: 720,
              }}
            >
              Iconic Victorian steel engineering—proving timeless design endures for over a century.
            </p>
            <div
              style={{
                width: lineW,
                height: 5,
                borderRadius: 3,
                marginTop: 26,
                background: "linear-gradient(90deg, #ea580c 0%, #fbbf24 100%)",
              }}
            />
          </div>

          <div
            style={{
              position: "absolute",
              right: 118,
              top: 120,
              width: 720,
              height: 720,
              borderRadius: 28,
              overflow: "hidden",
              border: "2.5px solid rgba(251, 146, 60, 0.5)",
              boxShadow: "0 28px 70px rgba(2, 6, 23, 0.8)",
              opacity: cardSpring,
              transform: `translateY(${(1 - cardSpring) * 28}px)`,
            }}
          >
            <Img
              src={staticFile("images/forth-dusk.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `scale(${photoZoom})`,
              }}
            />
          </div>
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 2: Firth of Forth 2D Railway Map (Edinburgh <-> Northern Scotland)
 * + animated 1890 -> 2026 (136 Years Old) heritage timeline.
 */
export const FirthMapAndAgeScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const railDraw = interpolate(frame, [20, 150], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const trainMove = interpolate(frame, [60, 260], [0.1, 0.92], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const agePop = spring({
    frame: frame - 210,
    fps,
    config: { damping: 15, stiffness: 115 },
  });
  const yearCounter = useAnimatedMetric(215, 345, 1890, 2026);
  const ageYears = Math.max(0, yearCounter - 1890);

  const tx = 660 + (1260 - 660) * trainMove;
  const ty = 740 + (260 - 740) * trainMove;

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 14, y: 12, zoom: 1.0 },
          { frame: duration, x: -16, y: -12, zoom: 1.08 },
        ]}
      >
        <ParallaxLayer depth={0.25} baseScale={1.08}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="ft2" />
            <rect width="1920" height="1080" fill="url(#ft2-sea-strait)" />
            <rect width="1920" height="1080" fill="url(#ft2-grid)" />
            <text
              x="1410"
              y="550"
              fill="#7dd3fc"
              fontSize="22"
              fontWeight="800"
              letterSpacing="0.24em"
              opacity="0.6"
            >
              FIRTH OF FORTH
            </text>
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={0.85} baseScale={1.04}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="ft2l" />

            {/* Fife / Northern Scotland Coast (Top) */}
            <g filter="url(#ft2l-shadow)">
              <path
                d="M -60 -60 L 1980 -60 L 1980 340 Q 1580 365, 1340 420 Q 1120 475, 960 445 Q 720 400, 460 450 Q 220 490, -60 435 Z"
                fill="url(#ft2l-hill-warm)"
                stroke="#86efac"
                strokeWidth="3"
              />
            </g>

            {/* Lothian / Edinburgh Coast (Bottom) */}
            <g filter="url(#ft2l-shadow)">
              <path
                d="M -60 615 Q 320 650, 620 635 Q 890 615, 1140 645 Q 1440 680, 1980 620 L 1980 1140 L -60 1140 Z"
                fill="url(#ft2l-hill-mid)"
                stroke="#86efac"
                strokeWidth="3"
              />
            </g>

            {/* Main Railway Line (Edinburgh -> Forth Bridge -> Northern Scotland) */}
            <line
              x1="660"
              y1="740"
              x2={660 + (1260 - 660) * railDraw}
              y2={740 + (260 - 740) * railDraw}
              stroke="#fbbf24"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <line
              x1="660"
              y1="740"
              x2={660 + (1260 - 660) * railDraw}
              y2={740 + (260 - 740) * railDraw}
              stroke="#0f172a"
              strokeWidth="4"
              strokeDasharray="10 10"
            />

            {/* Forth Bridge crossing marker over the Firth */}
            {railDraw > 0.4 && (
              <g>
                <line
                  x1="895"
                  y1="552"
                  x2="1050"
                  y2="428"
                  stroke="#ef4444"
                  strokeWidth="20"
                  strokeLinecap="round"
                />
                <circle cx="972" cy="490" r="10" fill="#ffffff" />
              </g>
            )}

            {/* Animated Railway Train dot moving north */}
            {railDraw > 0.5 && (
              <g transform={`translate(${tx}, ${ty}) rotate(-38)`}>
                <rect x="-26" y="-8" width="52" height="16" rx="5" fill="#ffffff" stroke="#ef4444" strokeWidth="3" />
                <circle cx="18" cy="0" r="4" fill="#fbbf24" />
              </g>
            )}

            {/* City Pins */}
            <g>
              <circle cx="660" cy="740" r="12" fill="#fbbf24" stroke="#ffffff" strokeWidth="3" />
              <rect x="375" y="705" width="260" height="64" rx="14" fill="rgba(7,17,33,0.92)" stroke="#fbbf24" strokeWidth="2.5" />
              <text x="505" y="746" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="900">
                EDINBURGH
              </text>

              <circle cx="1260" cy="260" r="12" fill="#38bdf8" stroke="#ffffff" strokeWidth="3" />
              <rect x="1290" y="226" width="320" height="64" rx="14" fill="rgba(7,17,33,0.92)" stroke="#38bdf8" strokeWidth="2.5" />
              <text x="1450" y="267" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="900">
                NORTHERN SCOTLAND
              </text>
            </g>

            {/* 1890 -> 2026 (136 Years Old) Heritage Timeline Card */}
            {agePop > 0.02 && (
              <g opacity={agePop} transform="translate(1220, 650)">
                <rect
                  x="0"
                  y="0"
                  width="540"
                  height="195"
                  rx="22"
                  fill="rgba(7, 17, 33, 0.94)"
                  stroke="#ea580c"
                  strokeWidth="3"
                />
                <text x="36" y="42" fill="#fdba74" fontSize="16" fontWeight="800" letterSpacing="0.18em">
                  OPENED IN 1890
                </text>
                <text x="36" y="106" fill="#ffffff" fontSize="62" fontWeight="900">
                  {yearCounter}
                  <tspan fontSize="30" fill="#fbbf24"> • {ageYears} YEARS OLD</tspan>
                </text>
                {/* Timeline progress bar */}
                <rect x="36" y="138" width="468" height="12" rx="6" fill="rgba(148,163,184,0.22)" />
                <rect
                  x="36"
                  y="138"
                  width={468 * (ageYears / 136)}
                  height="12"
                  rx="6"
                  fill="#fbbf24"
                />
                <text x="36" y="176" fill="#cbd5e1" fontSize="15" fontWeight="700">
                  1890 ───────────────────────── 2026
                </text>
              </g>
            )}
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Scottish Railway Link"
            title={frame < 215 ? "Edinburgh to Northern Scotland" : "136 Years of Engineering"}
            highlightText={frame < 215 ? "Edinburgh" : "136 Years"}
            accentColor="#fbbf24"
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};
