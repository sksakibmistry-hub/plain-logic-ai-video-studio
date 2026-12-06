import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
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

// 7 piers across x = 180..1260 (180px spacing) with Tarn valley profile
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
  const zoom = interpolate(frame, [0, 75], [1, 1.07], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });
  const reveal = interpolate(frame, [0, 22], [0, 1], {
    extrapolateRight: "clamp",
  });
  const slideY = interpolate(frame, [0, 24], [24, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: "clamp",
  });

  return (
    <SceneFade durationInFrames={75} fadeIn={10} fadeOut={14}>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${zoom})`,
        }}
      >
        <div
          style={{
            opacity: reveal,
            transform: `translateY(${slideY}px)`,
            textAlign: "center",
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#2563eb",
              marginBottom: 18,
            }}
          >
            Aveyron • Southern France
          </div>
          <h1
            style={{
              fontSize: 88,
              fontWeight: 800,
              color: "#0f172a",
              margin: 0,
              letterSpacing: "-0.03em",
            }}
          >
            {title}
          </h1>
          <div
            style={{
              width: interpolate(frame, [8, 36], [0, 220], {
                easing: Easing.out(Easing.cubic),
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              height: 4,
              backgroundColor: "#2563eb",
              margin: "24px auto 0",
              borderRadius: 2,
            }}
          />
        </div>

        {/* Clean background silhouette of the 7-pylon viaduct */}
        <svg
          width="1560"
          height="320"
          viewBox="0 0 1440 320"
          style={{ position: "absolute", bottom: 110, opacity: 0.22 }}
          fill="none"
        >
          <path
            d="M 40 240 Q 380 310, 720 305 Q 1060 300, 1400 236 L 1400 320 L 40 320 Z"
            fill="#94a3b8"
          />
          <rect x="70" y="184" width="1300" height="8" fill="#1e3a8a" />
          {PIER_X.map((x, idx) => (
            <g key={x}>
              <rect x={x - 7} y={192} width="14" height={90} fill="#1e3a8a" />
              <polygon
                points={`${x - 6},184 ${x + 6},184 ${x},82`}
                fill="#1d4ed8"
              />
              {[-55, -35, -18, 18, 35, 55].map((dx) => (
                <line
                  key={`${idx}-${dx}`}
                  x1={x}
                  y1={96}
                  x2={x + dx}
                  y2={184}
                  stroke="#3b82f6"
                  strokeWidth="1.5"
                />
              ))}
            </g>
          ))}
        </svg>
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

  const metersCount = Math.round(
    interpolate(frame, [24, 96], [0, 343], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  // Height scale in SVG: ground y=490, 343m -> height 390px (y=100), 330m -> height 375px (y=115)
  const groundY = 490;
  const eiffelTopY = groundY - 375 * eiffelGrow;
  const millauTopY = groundY - 390 * millauGrow;

  return (
    <SceneFade durationInFrames={213} fadeIn={12} fadeOut={14}>
      <AbsoluteFill
        style={{
          padding: "70px 110px 120px",
          justifyContent: "space-between",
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
        </div>

        <svg width="1660" height="560" viewBox="0 0 1440 540" fill="none">
          {/* Height guide grid */}
          {[
            { m: 100, y: 376 },
            { m: 200, y: 263 },
            { m: 300, y: 149 },
            { m: 330, y: 115 },
            { m: 343, y: 100 },
          ].map((g) => (
            <g key={g.m}>
              <line
                x1="120"
                y1={g.y}
                x2="1320"
                y2={g.y}
                stroke={g.m >= 330 ? "#93c5fd" : "#e2e8f0"}
                strokeWidth={g.m >= 330 ? "2" : "1.5"}
                strokeDasharray={g.m >= 330 ? "8 6" : undefined}
              />
              <text
                x="56"
                y={g.y + 5}
                fill={g.m === 343 ? "#1d4ed8" : "#64748b"}
                fontSize="15"
                fontWeight={g.m >= 330 ? "700" : "500"}
              >
                {g.m} m
              </text>
            </g>
          ))}

          {/* Ground baseline */}
          <line
            x1="110"
            y1={groundY}
            x2="1330"
            y2={groundY}
            stroke="#334155"
            strokeWidth="3"
          />

          {/* Eiffel Tower silhouette (330m) */}
          <g>
            <path
              d={`M 360 ${groundY} Q 425 ${groundY - 190 * eiffelGrow} 448 ${eiffelTopY} L 452 ${eiffelTopY} Q 475 ${groundY - 190 * eiffelGrow} 540 ${groundY} L 502 ${groundY} Q 484 ${groundY - 56 * eiffelGrow} 450 ${groundY - 56 * eiffelGrow} Q 416 ${groundY - 56 * eiffelGrow} 398 ${groundY} Z`}
              fill="#64748b"
              opacity="0.88"
            />
            <line
              x1="450"
              y1={eiffelTopY}
              x2="450"
              y2={Math.max(eiffelTopY - 22 * eiffelGrow, 90)}
              stroke="#475569"
              strokeWidth="4"
            />
            <text
              x="450"
              y={groundY + 34}
              textAnchor="middle"
              fill="#334155"
              fontSize="20"
              fontWeight="700"
            >
              Eiffel Tower (330 m)
            </text>
          </g>

          {/* Millau Viaduct Mast & Pier (343m) */}
          <g>
            {/* Concrete pier */}
            <polygon
              points={`918,${groundY} 982,${groundY} 966,${groundY - 265 * millauGrow} 934,${groundY - 265 * millauGrow}`}
              fill="#475569"
            />
            {/* Deck slice */}
            <rect
              x="760"
              y={groundY - 265 * millauGrow - 10}
              width="380"
              height="12"
              rx="2"
              fill="#0f172a"
              opacity={millauGrow}
            />
            {/* Steel pylon mast rising to 343m */}
            <polygon
              points={`936,${groundY - 265 * millauGrow - 10} 964,${groundY - 265 * millauGrow - 10} 953,${millauTopY} 947,${millauTopY}`}
              fill="#1d4ed8"
            />
            {/* Stay cables */}
            {[-150, -110, -70, 70, 110, 150].map((dx) => (
              <line
                key={dx}
                x1="950"
                y1={millauTopY + 18 * millauGrow}
                x2={950 + dx}
                y2={groundY - 265 * millauGrow - 10}
                stroke="#3b82f6"
                strokeWidth="2.5"
                opacity={millauGrow}
              />
            ))}
            <text
              x="950"
              y={groundY + 34}
              textAnchor="middle"
              fill="#1d4ed8"
              fontSize="20"
              fontWeight="700"
            >
              Millau Viaduct (343 m)
            </text>
          </g>

          {/* +13m taller callout badge */}
          <g opacity={comparisonBadge}>
            <rect
              x="1040"
              y="84"
              width="255"
              height="56"
              rx="10"
              fill="#2563eb"
            />
            <text
              x="1168"
              y="119"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="20"
              fontWeight="700"
            >
              13 m Taller Than Eiffel Tower
            </text>
          </g>
        </svg>
      </AbsoluteFill>
    </SceneFade>
  );
};

const Scene3RouteMap: React.FC = () => {
  const frame = useCurrentFrame();
  // Route draws 0 -> 110 frames; valley congestion pulses after frame 140 (~13.4s)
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

  const totalPathLength = 420;
  const dashOffset = interpolate(routeDraw, [0, 1], [totalPathLength, 0]);

  return (
    <SceneFade durationInFrames={338} fadeIn={12} fadeOut={14}>
      <AbsoluteFill
        style={{
          padding: "70px 110px 120px",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 60,
        }}
      >
        <div style={{ width: 640 }}>
          <div
            style={{
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#2563eb",
              marginBottom: 12,
            }}
          >
            The Travel Bottleneck
          </div>
          <h2
            style={{
              fontSize: 52,
              fontWeight: 800,
              color: "#0f172a",
              margin: 0,
              lineHeight: 1.12,
            }}
          >
            Northern France to the Mediterranean
          </h2>
          <p
            style={{
              fontSize: 26,
              color: "#475569",
              marginTop: 20,
              lineHeight: 1.45,
            }}
          >
            Every major route southward funneled through the steep Millau valley—creating severe holiday gridlock.
          </p>

          <div
            style={{
              marginTop: 28,
              opacity: bottleneckReveal,
              backgroundColor: "#fef2f2",
              borderLeft: "5px solid #dc2626",
              borderRadius: 8,
              padding: "16px 22px",
            }}
          >
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: "#b91c1c",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              Choke Point: Millau Valley
            </div>
            <div style={{ fontSize: 22, color: "#7f1d1d", marginTop: 4 }}>
              Heavy holiday traffic jammed mountain roads
            </div>
          </div>
        </div>

        {/* Minimalist stylized map of France */}
        <svg width="780" height="620" viewBox="0 0 640 540" fill="none">
          {/* Mediterranean sea */}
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

          {/* France hexagon outline */}
          <path
            d="M 275 45 L 445 105 L 495 225 L 455 340 L 495 425 L 350 445 L 255 460 L 140 420 L 160 275 L 90 190 L 185 110 Z"
            fill="#f1f5f9"
            stroke="#94a3b8"
            strokeWidth="3"
          />

          {/* North -> South route path */}
          <path
            d="M 310 130 Q 325 225, 345 335 Q 375 390, 415 432"
            stroke="#2563eb"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={totalPathLength}
            strokeDashoffset={dashOffset}
          />

          {/* Northern France marker */}
          <circle cx="310" cy="130" r="9" fill="#0f172a" />
          <text x="330" y="136" fill="#0f172a" fontSize="18" fontWeight="700">
            Northern France
          </text>

          {/* Mediterranean Coast marker */}
          <circle cx="415" cy="432" r="9" fill="#1d4ed8" />
          <text x="432" y="425" fill="#1d4ed8" fontSize="17" fontWeight="700">
            Mediterranean Coast
          </text>

          {/* Millau Valley choke point */}
          <g opacity={bottleneckReveal}>
            <circle
              cx="345"
              cy="335"
              r={26 * pulse}
              fill="#ef4444"
              opacity="0.22"
            />
            <circle cx="345" cy="335" r="11" fill="#dc2626" />
            <rect
              x="168"
              y="314"
              width="156"
              height="42"
              rx="8"
              fill="#ffffff"
              stroke="#dc2626"
              strokeWidth="2"
            />
            <text
              x="246"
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
      </AbsoluteFill>
    </SceneFade>
  );
};

const Scene4SolutionReveal: React.FC = () => {
  const frame = useCurrentFrame();
  // 0..90: valley delay; 90..200: viaduct sweeps across above valley
  const bridgeProgress = interpolate(frame, [85, 165], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const oldLabelOpacity = interpolate(frame, [80, 110], [1, 0.28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneFade durationInFrames={202} fadeIn={12} fadeOut={14}>
      <AbsoluteFill style={{ padding: "70px 110px 120px" }}>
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
              The Engineering Solution
            </div>
            <h2
              style={{
                fontSize: 52,
                fontWeight: 800,
                color: "#0f172a",
                margin: 0,
              }}
            >
              Bypassing the Valley High Above
            </h2>
          </div>

          <div
            style={{
              opacity: bridgeProgress,
              backgroundColor: "#eff6ff",
              border: "2px solid #2563eb",
              borderRadius: 10,
              padding: "12px 22px",
              color: "#1e3a8a",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            Hours of Delays → Direct Crossing
          </div>
        </div>

        <svg
          width="1660"
          height="540"
          viewBox="0 0 1440 500"
          fill="none"
          style={{ marginTop: 20 }}
        >
          <defs>
            <clipPath id="bridgeSweep">
              <rect
                x="0"
                y="0"
                width={1440 * bridgeProgress}
                height="500"
              />
            </clipPath>
          </defs>

          {/* Deep valley profile */}
          <path
            d="M 40 200 Q 340 430, 720 445 Q 1100 430, 1400 196 L 1400 490 L 40 490 Z"
            fill="#e2e8f0"
          />

          {/* Winding valley road (slow route) */}
          <g opacity={oldLabelOpacity}>
            <path
              d="M 100 220 Q 280 390, 500 410 Q 720 450, 940 405 Q 1160 385, 1340 215"
              stroke="#dc2626"
              strokeWidth="5"
              strokeDasharray="10 8"
              fill="none"
            />
            <rect
              x="570"
              y="386"
              width="300"
              height="44"
              rx="8"
              fill="#fef2f2"
              stroke="#dc2626"
              strokeWidth="2"
            />
            <text
              x="720"
              y="414"
              textAnchor="middle"
              fill="#b91c1c"
              fontSize="18"
              fontWeight="700"
            >
              Old Valley Route: Hours
            </text>
          </g>

          {/* Elevated Millau Viaduct sweeping across */}
          <g clipPath="url(#bridgeSweep)">
            <rect x="60" y="196" width="1320" height="10" fill="#0f172a" />
            {PIER_X.map((x, idx) => (
              <g key={x}>
                <rect
                  x={x - 8}
                  y="206"
                  width="16"
                  height={PIER_BASE_Y[idx] - 180}
                  fill="#475569"
                />
                <polygon
                  points={`${x - 7},196 ${x + 7},196 ${x},95`}
                  fill="#1d4ed8"
                />
                {[-50, -30, 30, 50].map((dx) => (
                  <line
                    key={`${idx}-${dx}`}
                    x1={x}
                    y1={108}
                    x2={x + dx}
                    y2={196}
                    stroke="#3b82f6"
                    strokeWidth="2"
                  />
                ))}
              </g>
            ))}
          </g>
        </svg>
      </AbsoluteFill>
    </SceneFade>
  );
};

const Scene5Structure7Piers: React.FC = () => {
  const frame = useCurrentFrame();
  // 0..155 frames (~26.0s–31.1s): 7 concrete piers + continuous steel deck
  // 155..332 frames (~31.2s–36.7s): 7 steel pylons + diagonal cables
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

  return (
    <SceneFade durationInFrames={332} fadeIn={12} fadeOut={14}>
      <AbsoluteFill style={{ padding: "70px 110px 120px" }}>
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
              7 Steel Pylons + Stay Cables
            </div>
          </div>
        </div>

        <svg
          width="1660"
          height="560"
          viewBox="0 0 1440 540"
          fill="none"
          style={{ marginTop: 12 }}
        >
          {/* Gorge contour */}
          <path
            d="M 40 330 Q 380 485, 720 492 Q 1060 485, 1400 326 L 1400 540 L 40 540 Z"
            fill="#e2e8f0"
          />

          {/* 7 Concrete Piers */}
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

          {/* Continuous Steel Deck */}
          <rect
            x="60"
            y={DECK_Y - 10}
            width={1320 * deckProgress}
            height="12"
            rx="3"
            fill="#0f172a"
          />

          {/* Diagonal Stay Cables */}
          {PIER_X.map((x, idx) => {
            const pylonTop = PYLON_TOP_Y[idx];
            return [-72, -52, -34, -18, 18, 34, 52, 72].map((dx, cIdx) => {
              const targetX = x + dx;
              const startAnchorY = pylonTop + 14 + Math.abs(cIdx - 3.5) * 8;
              const len = Math.hypot(targetX - x, DECK_Y - 10 - startAnchorY);
              const offset = interpolate(cablesProgress, [0, 1], [len, 0]);
              return (
                <line
                  key={`c-${idx}-${dx}`}
                  x1={x}
                  y1={startAnchorY}
                  x2={targetX}
                  y2={DECK_Y - 10}
                  stroke="#3b82f6"
                  strokeWidth="2.2"
                  strokeDasharray={len}
                  strokeDashoffset={offset}
                />
              );
            });
          })}

          {/* 7 Steel Pylons rising above the deck */}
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
          {/* Upper pier support */}
          <polygon points="555,580 645,580 625,380 575,380" fill="#475569" />

          {/* Diagonal stay cables (fan arrangement) */}
          {[
            -460, -390, -320, -250, -180, -110, 110, 180, 250, 320, 390, 460,
          ].map((dx, i) => {
            const anchorY = 110 + (Math.abs(i - 5.5) * 14);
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

          {/* Steel Box-Girder Deck */}
          <polygon points="60,365 1140,365 1120,390 80,390" fill="#0f172a" />

          {/* Central Steel Pylon */}
          <polygon points="578,365 622,365 606,82 594,82" fill="#1e3a8a" />

          {/* Callout Banner */}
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

          {/* Cable tension label */}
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
  // 0..115 (~40..43.8s): 2,460m length ruler
  // 115..250 (~43.8..48.3s): 343m mast height ruler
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
  const zoom = interpolate(frame, [0, 300], [1.0, 1.06], {
    easing: Easing.out(Easing.ease),
    extrapolateRight: "clamp",
  });

  return (
    <SceneFade durationInFrames={300} fadeIn={12} fadeOut={18}>
      <AbsoluteFill
        style={{
          padding: "70px 110px 120px",
          transform: `scale(${zoom})`,
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#2563eb",
              marginBottom: 8,
            }}
          >
            Engineering Scale
          </div>
          <h2
            style={{
              fontSize: 54,
              fontWeight: 800,
              color: "#0f172a",
              margin: 0,
            }}
          >
            Millau Viaduct — Final Dimensions
          </h2>
        </div>

        <svg
          width="1660"
          height="560"
          viewBox="0 0 1440 540"
          fill="none"
          style={{ marginTop: 14 }}
        >
          {/* Valley mist & silhouette */}
          <path
            d="M 40 340 Q 380 485, 720 492 Q 1060 485, 1400 336 L 1400 540 L 40 540 Z"
            fill="#e2e8f0"
          />

          {/* Full 7-pylon viaduct */}
          <rect x="60" y="268" width="1320" height="10" rx="2" fill="#0f172a" />
          {PIER_X.map((x, idx) => (
            <g key={x}>
              <polygon
                points={`${x - 13},${PIER_BASE_Y[idx]} ${x + 13},${PIER_BASE_Y[idx]} ${x + 8},278 ${x - 8},278`}
                fill="#475569"
              />
              <polygon
                points={`${x - 8},268 ${x + 8},268 ${x + 2},${PYLON_TOP_Y[idx]} ${x - 2},${PYLON_TOP_Y[idx]}`}
                fill="#1d4ed8"
              />
              {[-68, -46, -26, 26, 46, 68].map((dx) => (
                <line
                  key={`${idx}-${dx}`}
                  x1={x}
                  y1={PYLON_TOP_Y[idx] + 18}
                  x2={x + dx}
                  y2={268}
                  stroke="#3b82f6"
                  strokeWidth="2"
                />
              ))}
            </g>
          ))}

          {/* Horizontal length dimension ruler: 2,460 metres */}
          <g opacity={lengthReveal}>
            <line
              x1="60"
              y1="82"
              x2={60 + 1320 * lengthReveal}
              y2="82"
              stroke="#0f172a"
              strokeWidth="3"
            />
            <line x1="60" y1="68" x2="60" y2="96" stroke="#0f172a" strokeWidth="3" />
            <line
              x1="1380"
              y1="68"
              x2="1380"
              y2="96"
              stroke="#0f172a"
              strokeWidth="3"
            />
            <rect
              x="560"
              y="56"
              width="320"
              height="52"
              rx="10"
              fill="#0f172a"
            />
            <text
              x="720"
              y="89"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="22"
              fontWeight="800"
            >
              2,460 METRES LONG
            </text>
          </g>

          {/* Vertical height dimension ruler on tallest central mast: 343 metres */}
          <g opacity={heightReveal}>
            <line
              x1="765"
              y1={488 - 370 * heightReveal}
              x2="765"
              y2="488"
              stroke="#2563eb"
              strokeWidth="3.5"
            />
            <line
              x1="752"
              y1="118"
              x2="778"
              y2="118"
              stroke="#2563eb"
              strokeWidth="3.5"
            />
            <line
              x1="752"
              y1="488"
              x2="778"
              y2="488"
              stroke="#2563eb"
              strokeWidth="3.5"
            />
            <rect
              x="792"
              y="314"
              width="255"
              height="52"
              rx="10"
              fill="#2563eb"
            />
            <text
              x="920"
              y="347"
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
    </SceneFade>
  );
};

export const MillauViaduct: React.FC<MillauViaductProps> = ({
  title = "Millau Viaduct, France",
  voiceoverVolume = 1.0,
  backgroundMusicVolume = 0.1,
  showSubtitles = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const currentSec = frame / fps;

  const safeVoVol = clampVolume(voiceoverVolume, 1.0, "voiceoverVolume");
  const safeBgVol = clampVolume(
    backgroundMusicVolume,
    0.1,
    "backgroundMusicVolume"
  );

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
      {/* Subtle documentary border */}
      <div
        style={{
          position: "absolute",
          inset: 30,
          border: "1px solid #e2e8f0",
          borderRadius: 12,
          pointerEvents: "none",
          zIndex: 10,
        }}
      />

      {/* Voiceover + soft ducked ambient background music */}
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

      {/* Scene 1: 0.00s - 2.50s */}
      <Sequence from={0} durationInFrames={75}>
        <Scene1Title title={title} />
      </Sequence>

      {/* Scene 2: 2.07s - 9.17s (343m vs Eiffel Tower) */}
      <Sequence from={62} durationInFrames={213}>
        <Scene2HeightComparison />
      </Sequence>

      {/* Scene 3: 8.73s - 20.00s (Northern France -> Mediterranean -> Millau Valley) */}
      <Sequence from={262} durationInFrames={338}>
        <Scene3RouteMap />
      </Sequence>

      {/* Scene 4: 19.60s - 26.33s (Hours of delay -> Viaduct bypasses valley) */}
      <Sequence from={588} durationInFrames={202}>
        <Scene4SolutionReveal />
      </Sequence>

      {/* Scene 5: 25.93s - 37.00s (7 concrete piers, steel deck, 7 steel pylons) */}
      <Sequence from={778} durationInFrames={332}>
        <Scene5Structure7Piers />
      </Sequence>

      {/* Scene 6: 36.60s - 40.40s (Cable-stayed bridge zoom) */}
      <Sequence from={1098} durationInFrames={114}>
        <Scene6CableStayedZoom />
      </Sequence>

      {/* Scene 7: 40.00s - 50.00s (2,460m long, 343m tall finale) */}
      <Sequence from={1200} durationInFrames={300}>
        <Scene7FinaleDimensions />
      </Sequence>

      {/* Synchronized documentary subtitles */}
      {showSubtitles && activeCue && (
        <div
          style={{
            position: "absolute",
            bottom: 54,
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
