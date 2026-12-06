import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { clampVolume } from "../components/mediaValidation";

export type MillauViaductProps = {
  title?: string;
  voiceoverVolume?: number;
  backgroundMusicVolume?: number;
  sfxVolume?: number;
  showSubtitles?: boolean;
};

type SubtitleCue = {
  startSec: number;
  endSec: number;
  text: string;
};

const SUBTITLE_CUES: SubtitleCue[] = [
  { startSec: 0.0, endSec: 2.0, text: "Millau Viaduct, France." },
  {
    startSec: 2.2,
    endSec: 6.5,
    text: "The tallest point of this bridge reaches 343 metres.",
  },
  {
    startSec: 6.65,
    endSec: 8.75,
    text: "That's taller than the Eiffel Tower!",
  },
  {
    startSec: 8.85,
    endSec: 13.1,
    text: "Imagine you're driving from northern France towards the Mediterranean coast.",
  },
  {
    startSec: 13.35,
    endSec: 19.65,
    text: "Before this bridge existed, you could get stuck driving through the Millau valley, especially during busy holiday periods.",
  },
  {
    startSec: 19.7,
    endSec: 22.55,
    text: "At times, crossing the valley could take hours.",
  },
  {
    startSec: 22.65,
    endSec: 25.95,
    text: "To solve this problem, engineers built the Millau Viaduct.",
  },
  {
    startSec: 26.0,
    endSec: 31.0,
    text: "The bridge stands on seven concrete piers, which support a continuous steel deck.",
  },
  {
    startSec: 31.2,
    endSec: 36.6,
    text: "Seven steel pylons rise above the deck, with diagonal cables connecting them to the bridge.",
  },
  {
    startSec: 36.8,
    endSec: 39.8,
    text: "This design is called a cable-stayed bridge.",
  },
  {
    startSec: 40.0,
    endSec: 48.8,
    text: "The entire bridge is 2,460 metres long, and its tallest mast reaches 343 metres above its base.",
  },
];

const PIER_X = [180, 360, 540, 720, 900, 1080, 1260];
const PIER_BASE_Y = [340, 412, 470, 488, 462, 404, 336];
const DECK_Y = 278;
const PYLON_TOP_Y = [152, 140, 128, 118, 128, 140, 152];

const SceneFade: React.FC<{
  durationInFrames: number;
  fadeIn?: number;
  fadeOut?: number;
  children: React.ReactNode;
}> = ({ durationInFrames, fadeIn = 12, fadeOut = 12, children }) => {
  const frame = useCurrentFrame();
  const inOp =
    fadeIn > 0
      ? interpolate(frame, [0, fadeIn], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const outOp =
    fadeOut > 0
      ? interpolate(
          frame,
          [Math.max(0, durationInFrames - fadeOut), durationInFrames],
          [1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        )
      : 1;

  return <AbsoluteFill style={{ opacity: inOp * outOp }}>{children}</AbsoluteFill>;
};

const Scene1Title: React.FC<{ title: string }> = ({ title }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 78], [1.04, 1.12], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });
  const reveal = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });
  const slideY = interpolate(frame, [0, 22], [22, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

  return (
    <SceneFade durationInFrames={78} fadeIn={8} fadeOut={14}>
      <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0f172a" }}>
        <Img
          src={staticFile("images/millau-landscape.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "60% 45%",
            transform: `scale(${zoom})`,
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(15,23,42,0.52) 0%, rgba(15,23,42,0.68) 100%)",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              opacity: reveal,
              transform: `translateY(${slideY}px)`,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#93c5fd",
                marginBottom: 18,
              }}
            >
              Aveyron • Southern France
            </div>
            <h1
              style={{
                fontSize: 92,
                fontWeight: 800,
                color: "#ffffff",
                margin: 0,
                letterSpacing: "-0.03em",
              }}
            >
              {title}
            </h1>
            <div
              style={{
                width: interpolate(frame, [8, 36], [0, 240], {
                  easing: Easing.out(Easing.cubic),
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                height: 4,
                backgroundColor: "#60a5fa",
                margin: "24px auto 0",
                borderRadius: 2,
              }}
            />
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </SceneFade>
  );
};

const Scene2HeightComparison: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const eiffelGrow = spring({
    frame: frame - 8,
    fps,
    config: { damping: 18, stiffness: 90 },
  });
  const millauGrow = spring({
    frame: frame - 26,
    fps,
    config: { damping: 18, stiffness: 80 },
  });
  const comparisonBadge = spring({
    frame: frame - 135,
    fps,
    config: { damping: 15, stiffness: 120 },
  });
  const eiffelPhotoZoom = interpolate(frame, [110, 210], [1.0, 1.08], {
    easing: Easing.out(Easing.ease),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eiffelPhotoOpacity = interpolate(frame, [110, 138], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const metersCount = Math.round(
    interpolate(frame, [24, 96], [0, 343], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const groundY = 490;
  const eiffelTopY = groundY - 375 * eiffelGrow;
  const millauTopY = groundY - 390 * millauGrow;

  return (
    <SceneFade durationInFrames={212} fadeIn={12} fadeOut={14}>
      <AbsoluteFill
        style={{
          padding: "64px 96px 120px",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 44,
        }}
      >
        <div style={{ flex: 1 }}>
          <div
            style={{
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#2563eb",
              marginBottom: 8,
            }}
          >
            Record Structural Height
          </div>
          <h2
            style={{
              fontSize: 54,
              fontWeight: 800,
              color: "#0f172a",
              margin: 0,
            }}
          >
            {metersCount} Metres Tall
          </h2>

          <svg
            width="1060"
            height="560"
            viewBox="0 0 1120 540"
            fill="none"
            style={{ marginTop: 12 }}
          >
            {[
              { m: 100, y: 376 },
              { m: 200, y: 263 },
              { m: 300, y: 149 },
              { m: 330, y: 115 },
              { m: 343, y: 100 },
            ].map((g) => (
              <g key={g.m}>
                <line
                  x1="100"
                  y1={g.y}
                  x2="1060"
                  y2={g.y}
                  stroke={g.m >= 330 ? "#93c5fd" : "#e2e8f0"}
                  strokeWidth={g.m >= 330 ? "2" : "1.5"}
                  strokeDasharray={g.m >= 330 ? "8 6" : undefined}
                />
                <text
                  x="28"
                  y={g.y + 5}
                  fill={g.m === 343 ? "#1d4ed8" : "#64748b"}
                  fontSize="15"
                  fontWeight={g.m >= 330 ? "700" : "500"}
                >
                  {g.m} m
                </text>
              </g>
            ))}

            <line
              x1="90"
              y1={groundY}
              x2="1070"
              y2={groundY}
              stroke="#334155"
              strokeWidth="3"
            />

            <g>
              <path
                d={`M 260 ${groundY} Q 325 ${groundY - 190 * eiffelGrow} 348 ${eiffelTopY} L 352 ${eiffelTopY} Q 375 ${groundY - 190 * eiffelGrow} 440 ${groundY} L 402 ${groundY} Q 384 ${groundY - 56 * eiffelGrow} 350 ${groundY - 56 * eiffelGrow} Q 316 ${groundY - 56 * eiffelGrow} 298 ${groundY} Z`}
                fill="#64748b"
                opacity="0.88"
              />
              <line
                x1="350"
                y1={eiffelTopY}
                x2="350"
                y2={Math.max(eiffelTopY - 22 * eiffelGrow, 90)}
                stroke="#475569"
                strokeWidth="4"
              />
              <text
                x="350"
                y={groundY + 34}
                textAnchor="middle"
                fill="#334155"
                fontSize="20"
                fontWeight="700"
              >
                Eiffel Tower (330 m)
              </text>
            </g>

            <g>
              <polygon
                points={`758,${groundY} 822,${groundY} 806,${groundY - 265 * millauGrow} 774,${groundY - 265 * millauGrow}`}
                fill="#475569"
              />
              <rect
                x="600"
                y={groundY - 265 * millauGrow - 10}
                width="380"
                height="12"
                rx="2"
                fill="#0f172a"
                opacity={millauGrow}
              />
              <polygon
                points={`776,${groundY - 265 * millauGrow - 10} 804,${groundY - 265 * millauGrow - 10} 793,${millauTopY} 787,${millauTopY}`}
                fill="#1d4ed8"
              />
              {[-150, -110, -70, 70, 110, 150].map((dx) => (
                <line
                  key={dx}
                  x1="790"
                  y1={millauTopY + 18 * millauGrow}
                  x2={790 + dx}
                  y2={groundY - 265 * millauGrow - 10}
                  stroke="#3b82f6"
                  strokeWidth="2.5"
                  opacity={millauGrow}
                />
              ))}
              <text
                x="790"
                y={groundY + 34}
                textAnchor="middle"
                fill="#1d4ed8"
                fontSize="20"
                fontWeight="700"
              >
                Millau Viaduct (343 m)
              </text>
            </g>

            <g opacity={comparisonBadge}>
              <rect
                x="690"
                y="28"
                width="340"
                height="52"
                rx="10"
                fill="#2563eb"
              />
              <text
                x="860"
                y="61"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="20"
                fontWeight="700"
              >
                13 m Taller Than Eiffel Tower
              </text>
            </g>
          </svg>
        </div>

        <div
          style={{
            width: 520,
            height: 760,
            borderRadius: 18,
            overflow: "hidden",
            border: "2px solid #cbd5e1",
            position: "relative",
            opacity: eiffelPhotoOpacity,
            backgroundColor: "#0f172a",
          }}
        >
          <Img
            src={staticFile("images/eiffel-tower-real.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 35%",
              transform: `scale(${eiffelPhotoZoom})`,
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              padding: "24px 26px",
              background:
                "linear-gradient(0deg, rgba(15,23,42,0.88) 0%, rgba(15,23,42,0) 100%)",
              color: "#ffffff",
            }}
          >
            <div
              style={{
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: "#93c5fd",
              }}
            >
              PARIS BENCHMARK
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, marginTop: 4 }}>
              Eiffel Tower • 330 m
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </SceneFade>
  );
};

const Scene3RouteAndHighway: React.FC = () => {
  const frame = useCurrentFrame();
  const routeDraw = interpolate(frame, [10, 115], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bottleneckReveal = interpolate(frame, [135, 165], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 1 + Math.sin(frame * 0.22) * 0.16;
  const videoZoom = interpolate(frame, [0, 342], [1.0, 1.07]);
  const totalPathLength = 420;
  const dashOffset = interpolate(routeDraw, [0, 1], [totalPathLength, 0]);

  return (
    <SceneFade durationInFrames={342} fadeIn={12} fadeOut={14}>
      <AbsoluteFill style={{ backgroundColor: "#0f172a", overflow: "hidden" }}>
        <AbsoluteFill style={{ transform: `scale(${videoZoom})` }}>
          <OffthreadVideo
            src={staticFile("videos/france-autoroute-cc0.mp4")}
            muted
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </AbsoluteFill>

        <AbsoluteFill
          style={{
            background:
              "linear-gradient(90deg, rgba(15,23,42,0.88) 0%, rgba(15,23,42,0.72) 52%, rgba(15,23,42,0.58) 100%)",
            padding: "68px 96px 128px",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 48,
          }}
        >
          <div style={{ width: 700 }}>
            <div
              style={{
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#60a5fa",
                marginBottom: 14,
              }}
            >
              France • Holiday Corridor
            </div>
            <h2
              style={{
                fontSize: 58,
                fontWeight: 800,
                color: "#ffffff",
                margin: 0,
                lineHeight: 1.12,
              }}
            >
              Northern France to the Mediterranean
            </h2>
            <p
              style={{
                fontSize: 27,
                color: "#cbd5e1",
                marginTop: 22,
                lineHeight: 1.45,
              }}
            >
              Drivers heading south were funneled onto narrow winding roads through the Millau valley—leading to massive holiday traffic jams.
            </p>

            <div
              style={{
                marginTop: 28,
                opacity: bottleneckReveal,
                backgroundColor: "rgba(127, 29, 29, 0.85)",
                borderLeft: "5px solid #ef4444",
                borderRadius: 8,
                padding: "16px 22px",
              }}
            >
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#fecaca",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                Choke Point: Millau Valley
              </div>
              <div style={{ fontSize: 23, color: "#ffffff", marginTop: 4 }}>
                Heavy holiday congestion stalled traffic for kilometres
              </div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.95)",
              borderRadius: 18,
              padding: 20,
              border: "2px solid #cbd5e1",
            }}
          >
            <svg width="640" height="520" viewBox="0 0 640 540" fill="none">
              <path
                d="M 320 445 Q 430 435, 580 460 L 580 520 L 320 520 Z"
                fill="#dbeafe"
              />
              <text
                x="455"
                y="490"
                fill="#1d4ed8"
                fontSize="15"
                fontWeight="600"
                letterSpacing="0.1em"
              >
                MEDITERRANEAN
              </text>
              <path
                d="M 275 45 L 445 105 L 495 225 L 455 340 L 495 425 L 350 445 L 255 460 L 140 420 L 160 275 L 90 190 L 185 110 Z"
                fill="#f1f5f9"
                stroke="#94a3b8"
                strokeWidth="3"
              />
              <path
                d="M 310 130 Q 325 225, 345 335 Q 375 390, 415 432"
                stroke="#2563eb"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={totalPathLength}
                strokeDashoffset={dashOffset}
              />
              <circle cx="310" cy="130" r="9" fill="#0f172a" />
              <text
                x="330"
                y="136"
                fill="#0f172a"
                fontSize="18"
                fontWeight="700"
              >
                Northern France
              </text>
              <circle cx="415" cy="432" r="9" fill="#1d4ed8" />
              <text
                x="432"
                y="425"
                fill="#1d4ed8"
                fontSize="17"
                fontWeight="700"
              >
                Mediterranean Coast
              </text>

              <g opacity={bottleneckReveal}>
                <circle
                  cx="345"
                  cy="335"
                  r={26 * pulse}
                  fill="#ef4444"
                  opacity="0.24"
                />
                <circle cx="345" cy="335" r="11" fill="#dc2626" />
                <rect
                  x="164"
                  y="314"
                  width="160"
                  height="42"
                  rx="8"
                  fill="#ffffff"
                  stroke="#dc2626"
                  strokeWidth="2"
                />
                <text
                  x="244"
                  y="340"
                  textAnchor="middle"
                  fill="#b91c1c"
                  fontSize="16"
                  fontWeight="700"
                >
                  Millau Valley
                </text>
              </g>
            </svg>
          </div>
        </AbsoluteFill>
      </AbsoluteFill>
    </SceneFade>
  );
};

const Scene4SolutionRealReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const realReveal = interpolate(frame, [85, 120], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const realZoom = interpolate(frame, [85, 204], [1.0, 1.09], {
    easing: Easing.out(Easing.ease),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneFade durationInFrames={204} fadeIn={12} fadeOut={14}>
      <AbsoluteFill style={{ backgroundColor: "#f8fafc" }}>
        <AbsoluteFill style={{ padding: "70px 110px 120px" }}>
          <div
            style={{
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#dc2626",
              marginBottom: 8,
            }}
          >
            Before the Viaduct
          </div>
          <h2
            style={{
              fontSize: 54,
              fontWeight: 800,
              color: "#0f172a",
              margin: 0,
            }}
          >
            Crossing the Valley Took Hours
          </h2>

          <svg
            width="1660"
            height="540"
            viewBox="0 0 1440 500"
            fill="none"
            style={{ marginTop: 20 }}
          >
            <path
              d="M 40 200 Q 340 430, 720 445 Q 1100 430, 1400 196 L 1400 490 L 40 490 Z"
              fill="#e2e8f0"
            />
            <path
              d="M 100 220 Q 280 390, 500 410 Q 720 450, 940 405 Q 1160 385, 1340 215"
              stroke="#dc2626"
              strokeWidth="6"
              strokeDasharray="12 8"
              fill="none"
            />
            <rect
              x="545"
              y="366"
              width="350"
              height="52"
              rx="10"
              fill="#fef2f2"
              stroke="#dc2626"
              strokeWidth="2.5"
            />
            <text
              x="720"
              y="399"
              textAnchor="middle"
              fill="#b91c1c"
              fontSize="21"
              fontWeight="700"
            >
              Valley Bottleneck: Hours
            </text>
          </svg>
        </AbsoluteFill>

        <AbsoluteFill
          style={{
            opacity: realReveal,
            overflow: "hidden",
            backgroundColor: "#0f172a",
          }}
        >
          <Img
            src={staticFile("images/millau-viaduct-wide.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 42%",
              transform: `scale(${realZoom})`,
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(15,23,42,0.7) 0%, rgba(15,23,42,0.12) 45%, rgba(15,23,42,0.6) 100%)",
              padding: "68px 100px",
            }}
          >
            <div
              style={{
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#93c5fd",
                marginBottom: 8,
              }}
            >
              The Engineering Solution
            </div>
            <h2
              style={{
                fontSize: 56,
                fontWeight: 800,
                color: "#ffffff",
                margin: 0,
              }}
            >
              The Millau Viaduct
            </h2>
          </AbsoluteFill>
        </AbsoluteFill>
      </AbsoluteFill>
    </SceneFade>
  );
};

const Scene5RealPiersAndDiagram: React.FC = () => {
  const frame = useCurrentFrame();
  const piersProgress = interpolate(frame, [10, 85], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const deckProgress = interpolate(frame, [65, 130], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pylonsProgress = interpolate(frame, [152, 225], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cablesProgress = interpolate(frame, [205, 290], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const photoZoom = interpolate(frame, [0, 160], [1.0, 1.09], {
    extrapolateRight: "clamp",
  });
  const photoOpacity = interpolate(frame, [145, 180], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneFade durationInFrames={334} fadeIn={12} fadeOut={14}>
      <AbsoluteFill style={{ padding: "64px 96px 124px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#2563eb",
                marginBottom: 8,
              }}
            >
              Structural Anatomy
            </div>
            <h2
              style={{
                fontSize: 50,
                fontWeight: 800,
                color: "#0f172a",
                margin: 0,
              }}
            >
              7 Concrete Piers, Steel Deck &amp; 7 Steel Pylons
            </h2>
          </div>

          <div style={{ display: "flex", gap: 14 }}>
            <div
              style={{
                opacity: piersProgress,
                padding: "10px 18px",
                borderRadius: 8,
                backgroundColor: "#f1f5f9",
                border: "2px solid #475569",
                fontWeight: 700,
                fontSize: 18,
                color: "#1e293b",
              }}
            >
              7 Concrete Piers
            </div>
            <div
              style={{
                opacity: pylonsProgress,
                padding: "10px 18px",
                borderRadius: 8,
                backgroundColor: "#eff6ff",
                border: "2px solid #2563eb",
                fontWeight: 700,
                fontSize: 18,
                color: "#1d4ed8",
              }}
            >
              7 Steel Pylons + Diagonal Cables
            </div>
          </div>
        </div>

        <div
          style={{
            position: "relative",
            flex: 1,
            marginTop: 20,
            display: "flex",
            gap: 28,
            alignItems: "center",
          }}
        >
          {photoOpacity > 0.01 && (
            <div
              style={{
                width: 620,
                height: 640,
                borderRadius: 16,
                overflow: "hidden",
                border: "2px solid #cbd5e1",
                position: "relative",
                opacity: photoOpacity,
                flexShrink: 0,
              }}
            >
              <Img
                src={staticFile("images/millau-closeup.jpg")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: `scale(${photoZoom})`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: "18px 22px",
                  background:
                    "linear-gradient(0deg, rgba(15,23,42,0.85) 0%, rgba(15,23,42,0) 100%)",
                  color: "#ffffff",
                  fontSize: 22,
                  fontWeight: 700,
                }}
              >
                Concrete Piers Across the Tarn Valley
              </div>
            </div>
          )}

          <svg
            width="100%"
            height="620"
            viewBox="0 0 1440 540"
            fill="none"
            style={{ flex: 1 }}
          >
            <path
              d="M 40 330 Q 380 485, 720 492 Q 1060 485, 1400 326 L 1400 540 L 40 540 Z"
              fill="#e2e8f0"
            />
            {PIER_X.map((x, idx) => {
              const pDelay = idx * 0.08;
              const localP = interpolate(
                piersProgress,
                [pDelay, Math.min(1, pDelay + 0.45)],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
              const h = (PIER_BASE_Y[idx] - DECK_Y) * localP;
              const topY = PIER_BASE_Y[idx] - h;
              return (
                <g key={`pier-${x}`}>
                  <polygon
                    points={`${x - 14},${PIER_BASE_Y[idx]} ${x + 14},${PIER_BASE_Y[idx]} ${x + 9},${topY} ${x - 9},${topY}`}
                    fill="#475569"
                  />
                  <circle
                    cx={x}
                    cy={PIER_BASE_Y[idx] + 22}
                    r="14"
                    fill="#0f172a"
                    opacity={localP}
                  />
                  <text
                    x={x}
                    y={PIER_BASE_Y[idx] + 27}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="13"
                    fontWeight="700"
                    opacity={localP}
                  >
                    P{idx + 1}
                  </text>
                </g>
              );
            })}

            <rect
              x="60"
              y={DECK_Y - 10}
              width={1320 * deckProgress}
              height="12"
              rx="3"
              fill="#0f172a"
            />

            {PIER_X.map((x, idx) => {
              const pylonTop = PYLON_TOP_Y[idx];
              return [-72, -52, -34, -18, 18, 34, 52, 72].map((dx, cIdx) => {
                const targetX = x + dx;
                const startAnchorY = pylonTop + 14 + Math.abs(cIdx - 3.5) * 8;
                const len = Math.hypot(
                  targetX - x,
                  DECK_Y - 10 - startAnchorY
                );
                const offset = interpolate(cablesProgress, [0, 1], [len, 0]);
                return (
                  <line
                    key={`c-${idx}-${dx}`}
                    x1={x}
                    y1={startAnchorY}
                    x2={targetX}
                    y2={DECK_Y - 10}
                    stroke="#3b82f6"
                    strokeWidth="2.4"
                    strokeDasharray={len}
                    strokeDashoffset={offset}
                  />
                );
              });
            })}

            {PIER_X.map((x, idx) => {
              const topY =
                DECK_Y - 10 - (DECK_Y - 10 - PYLON_TOP_Y[idx]) * pylonsProgress;
              return (
                <g key={`pylon-${x}`} opacity={pylonsProgress}>
                  <polygon
                    points={`${x - 9},${DECK_Y - 10} ${x + 9},${DECK_Y - 10} ${x + 2},${topY} ${x - 2},${topY}`}
                    fill="#1d4ed8"
                  />
                  <text
                    x={x}
                    y={PYLON_TOP_Y[idx] - 14}
                    textAnchor="middle"
                    fill="#1d4ed8"
                    fontSize="14"
                    fontWeight="700"
                  >
                    Mast {idx + 1}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </AbsoluteFill>
    </SceneFade>
  );
};

const Scene6CableStayedZoom: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 114], [1.0, 1.1], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });
  const badgeOpacity = interpolate(frame, [10, 32], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <SceneFade durationInFrames={114} fadeIn={12} fadeOut={14}>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${zoom})`,
        }}
      >
        <svg width="1500" height="720" viewBox="0 0 1200 580" fill="none">
          <polygon points="555,580 645,580 625,380 575,380" fill="#475569" />
          {[
            -460, -390, -320, -250, -180, -110, 110, 180, 250, 320, 390, 460,
          ].map((dx, i) => {
            const anchorY = 110 + Math.abs(i - 5.5) * 14;
            return (
              <line
                key={dx}
                x1="600"
                y1={anchorY}
                x2={600 + dx}
                y2="365"
                stroke="#2563eb"
                strokeWidth="4"
                strokeLinecap="round"
              />
            );
          })}
          <polygon points="60,365 1140,365 1120,390 80,390" fill="#0f172a" />
          <polygon points="578,365 622,365 606,82 594,82" fill="#1e3a8a" />

          <g opacity={badgeOpacity}>
            <rect
              x="360"
              y="26"
              width="480"
              height="68"
              rx="12"
              fill="#ffffff"
              stroke="#2563eb"
              strokeWidth="3"
            />
            <text
              x="600"
              y="69"
              textAnchor="middle"
              fill="#0f172a"
              fontSize="28"
              fontWeight="800"
              letterSpacing="0.06em"
            >
              CABLE-STAYED BRIDGE
            </text>
          </g>

          <g opacity={badgeOpacity}>
            <rect
              x="815"
              y="196"
              width="255"
              height="48"
              rx="8"
              fill="#eff6ff"
              stroke="#3b82f6"
              strokeWidth="2"
            />
            <text
              x="942"
              y="226"
              textAnchor="middle"
              fill="#1d4ed8"
              fontSize="17"
              fontWeight="700"
            >
              Diagonal Stay Cables
            </text>
          </g>
        </svg>
      </AbsoluteFill>
    </SceneFade>
  );
};

const Scene7FinaleDimensions: React.FC = () => {
  const frame = useCurrentFrame();
  const lengthReveal = interpolate(frame, [10, 85], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const heightReveal = interpolate(frame, [115, 190], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const zoom = interpolate(frame, [0, 300], [1.02, 1.1], {
    easing: Easing.out(Easing.ease),
    extrapolateRight: "clamp",
  });

  return (
    <SceneFade durationInFrames={300} fadeIn={12} fadeOut={18}>
      <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#0f172a" }}>
        <Img
          src={staticFile("images/millau-viaduct-wide.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "50% 42%",
            transform: `scale(${zoom})`,
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(15,23,42,0.72) 0%, rgba(15,23,42,0.28) 48%, rgba(15,23,42,0.72) 100%)",
            padding: "64px 100px 120px",
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#93c5fd",
                marginBottom: 8,
              }}
            >
              Engineering Scale
            </div>
            <h2
              style={{
                fontSize: 54,
                fontWeight: 800,
                color: "#ffffff",
                margin: 0,
              }}
            >
              Millau Viaduct — Final Dimensions
            </h2>
          </div>

          <svg
            width="1680"
            height="560"
            viewBox="0 0 1440 540"
            fill="none"
            style={{ marginTop: 10 }}
          >
            <g opacity={lengthReveal}>
              <line
                x1="120"
                y1="108"
                x2={120 + 1200 * lengthReveal}
                y2="108"
                stroke="#ffffff"
                strokeWidth="3.5"
              />
              <line
                x1="120"
                y1="92"
                x2="120"
                y2="124"
                stroke="#ffffff"
                strokeWidth="3.5"
              />
              <line
                x1="1320"
                y1="92"
                x2="1320"
                y2="124"
                stroke="#ffffff"
                strokeWidth="3.5"
              />
              <rect
                x="550"
                y="82"
                width="340"
                height="52"
                rx="10"
                fill="#0f172a"
                stroke="#60a5fa"
                strokeWidth="2"
              />
              <text
                x="720"
                y="115"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="22"
                fontWeight="800"
              >
                2,460 METRES LONG
              </text>
            </g>

            <g opacity={heightReveal}>
              <line
                x1="720"
                y1={420 - 220 * heightReveal}
                x2="720"
                y2="420"
                stroke="#60a5fa"
                strokeWidth="4"
              />
              <line
                x1="706"
                y1="200"
                x2="734"
                y2="200"
                stroke="#60a5fa"
                strokeWidth="4"
              />
              <line
                x1="706"
                y1="420"
                x2="734"
                y2="420"
                stroke="#60a5fa"
                strokeWidth="4"
              />
              <rect
                x="752"
                y="282"
                width="270"
                height="52"
                rx="10"
                fill="#2563eb"
              />
              <text
                x="887"
                y="315"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="22"
                fontWeight="800"
              >
                343 METRES TALL
              </text>
            </g>
          </svg>
        </AbsoluteFill>
      </AbsoluteFill>
    </SceneFade>
  );
};

export const MillauViaduct: React.FC<MillauViaductProps> = ({
  title = "Millau Viaduct, France",
  voiceoverVolume = 1.0,
  backgroundMusicVolume = 0.08,
  sfxVolume = 0.22,
  showSubtitles = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const currentSec = frame / fps;

  const safeVoVol = clampVolume(voiceoverVolume, 1.0, "voiceoverVolume");
  const safeBgVol = clampVolume(
    backgroundMusicVolume,
    0.08,
    "backgroundMusicVolume"
  );
  const safeSfxVol = clampVolume(sfxVolume, 0.22, "sfxVolume");

  const activeCue = SUBTITLE_CUES.find(
    (c) => currentSec >= c.startSec && currentSec <= c.endSec
  );

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #f8fafc 0%, #ffffff 55%, #f1f5f9 100%)",
        fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
      }}
    >
      <Audio src={staticFile("audio/mb1.mp3")} volume={safeVoVol} />

      {safeBgVol > 0 && (
        <Audio
          src={staticFile("audio/sample-bg-music.mp3")}
          loop
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 45], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const fadeOut = interpolate(
              f,
              [durationInFrames - 60, durationInFrames],
              [1, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            return safeBgVol * fadeIn * fadeOut;
          }}
        />
      )}

      {safeSfxVol > 0 && (
        <>
          <Sequence from={0} durationInFrames={45}>
            <Audio src={staticFile("audio/sfx-chime.wav")} volume={safeSfxVol * 0.9} />
          </Sequence>
          <Sequence from={264} durationInFrames={155}>
            <Audio
              src={staticFile("audio/sfx-highway-cc0.mp3")}
              volume={(f) => {
                const fadeIn = interpolate(f, [0, 20], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                const fadeOut = interpolate(f, [120, 155], [1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                return safeSfxVol * 0.75 * fadeIn * fadeOut;
              }}
            />
          </Sequence>
          <Sequence from={585} durationInFrames={32}>
            <Audio src={staticFile("audio/sfx-transition.mp3")} volume={safeSfxVol} />
          </Sequence>
          <Sequence from={778} durationInFrames={92}>
            <Audio
              src={staticFile("audio/sfx-wind.mp3")}
              volume={(f) => {
                const fadeOut = interpolate(f, [65, 92], [1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                return safeSfxVol * 0.85 * fadeOut;
              }}
            />
          </Sequence>
          <Sequence from={1095} durationInFrames={32}>
            <Audio src={staticFile("audio/sfx-transition.mp3")} volume={safeSfxVol} />
          </Sequence>
          <Sequence from={1200} durationInFrames={45}>
            <Audio src={staticFile("audio/sfx-chime.wav")} volume={safeSfxVol * 0.8} />
          </Sequence>
        </>
      )}

      <Sequence from={0} durationInFrames={78}>
        <Scene1Title title={title} />
      </Sequence>
      <Sequence from={64} durationInFrames={212}>
        <Scene2HeightComparison />
      </Sequence>
      <Sequence from={260} durationInFrames={342}>
        <Scene3RouteAndHighway />
      </Sequence>
      <Sequence from={588} durationInFrames={204}>
        <Scene4SolutionRealReveal />
      </Sequence>
      <Sequence from={778} durationInFrames={334}>
        <Scene5RealPiersAndDiagram />
      </Sequence>
      <Sequence from={1098} durationInFrames={114}>
        <Scene6CableStayedZoom />
      </Sequence>
      <Sequence from={1200} durationInFrames={300}>
        <Scene7FinaleDimensions />
      </Sequence>

      {showSubtitles && activeCue && (
        <div
          style={{
            position: "absolute",
            bottom: 48,
            left: 140,
            right: 140,
            display: "flex",
            justifyContent: "center",
            zIndex: 20,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(15, 23, 42, 0.88)",
              color: "#f8fafc",
              padding: "14px 28px",
              borderRadius: 10,
              fontSize: 27,
              fontWeight: 500,
              lineHeight: 1.35,
              textAlign: "center",
              maxWidth: 1440,
            }}
          >
            {activeCue.text}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
