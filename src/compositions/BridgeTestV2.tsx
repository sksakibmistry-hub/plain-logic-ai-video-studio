import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type BridgeTestV2Props = {
  title: string;
  subtitle: string;
  showLabels?: boolean;
};

type CalloutSpec = {
  id: string;
  label: string;
  sublabel: string;
  startFrame: number;
  targetX: number;
  targetY: number;
  elbowX: number;
  elbowY: number;
  boxX: number;
  boxY: number;
  boxWidth: number;
};

// Exact parabolic curve matching SVG quadratic Bezier `M 420 92 Q 720 536 1020 92`
const centerCableY = (x: number): number => {
  const norm = (x - 720) / 300;
  return 314 - 222 * norm * norm;
};

// Exact quadratic Bezier Y for left side span `M 120 338 Q 270 255 420 92`
const leftCableY = (x: number): number => {
  const t = (x - 120) / 300;
  const u = 1 - t;
  return u * u * 338 + 2 * u * t * 255 + t * t * 92;
};

// Exact quadratic Bezier Y for right side span `M 1020 92 Q 1170 255 1320 338`
const rightCableY = (x: number): number => {
  const t = (x - 1020) / 300;
  const u = 1 - t;
  return u * u * 92 + 2 * u * t * 255 + t * t * 338;
};

const CALLOUTS: CalloutSpec[] = [
  {
    id: "anchorage",
    label: "ANCHORAGE",
    sublabel: "Secures cable tension",
    startFrame: 22,
    targetX: 112,
    targetY: 342,
    elbowX: 112,
    elbowY: 226,
    boxX: 126,
    boxY: 202,
    boxWidth: 190,
  },
  {
    id: "tower",
    label: "MAIN TOWER",
    sublabel: "Transfers vertical load",
    startFrame: 34,
    targetX: 404,
    targetY: 155,
    elbowX: 350,
    elbowY: 116,
    boxX: 152,
    boxY: 92,
    boxWidth: 196,
  },
  {
    id: "cable",
    label: "MAIN CABLE",
    sublabel: "Parabolic tension arc",
    startFrame: 46,
    targetX: 535,
    targetY: centerCableY(535),
    elbowX: 576,
    elbowY: 126,
    boxX: 586,
    boxY: 102,
    boxWidth: 196,
  },
  {
    id: "suspenders",
    label: "SUSPENDERS",
    sublabel: "Support roadway deck",
    startFrame: 58,
    targetX: 810,
    targetY: 310,
    elbowX: 774,
    elbowY: 214,
    boxX: 784,
    boxY: 190,
    boxWidth: 198,
  },
  {
    id: "truss",
    label: "TRUSS DECK",
    sublabel: "Stiffens span structure",
    startFrame: 70,
    targetX: 720,
    targetY: 358,
    elbowX: 720,
    elbowY: 472,
    boxX: 616,
    boxY: 474,
    boxWidth: 208,
  },
];

// Build Warren truss diagonal path along deck underside (x = 120..1320, y = 338..358)
const buildTrussPath = (): string => {
  const step = 24;
  const parts: string[] = ["M 120 358"];
  let up = true;
  for (let x = 120; x < 1320; x += step) {
    const nextX = Math.min(x + step, 1320);
    parts.push(`L ${nextX} ${up ? 338 : 358}`);
    up = !up;
  }
  return parts.join(" ");
};

const TRUSS_PATH = buildTrussPath();
const LEFT_SUSPENDERS = [160, 200, 240, 280, 320, 360];
const CENTER_SUSPENDERS = [
  450, 480, 510, 540, 570, 600, 630, 660, 690, 720, 750, 780, 810, 840, 870,
  900, 930, 960, 990,
];
const RIGHT_SUSPENDERS = [1080, 1120, 1160, 1200, 1240, 1280];
const LAMP_POSTS = [200, 320, 520, 640, 720, 800, 920, 1120, 1240];

export const BridgeTestV2: React.FC<BridgeTestV2Props> = ({
  title,
  subtitle,
  showLabels = true,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  // Smooth documentary camera zoom + subtle horizontal pan & vertical drift
  const cameraProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
    easing: Easing.bezier(0.33, 0, 0.25, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const zoom = interpolate(cameraProgress, [0, 1], [1.0, 1.09]);
  const panX = interpolate(cameraProgress, [0, 1], [-14, 14]);
  const panY = interpolate(cameraProgress, [0, 1], [6, -6]);

  // Documentary title & rule line entrance
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleTranslateY = interpolate(frame, [0, 22], [18, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ruleWidth = interpolate(frame, [4, 28], [0, 96], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Slow deterministic cloud drift across the sky
  const cloudDriftSlow = interpolate(frame, [0, durationInFrames], [0, 38]);
  const cloudDriftMed = interpolate(frame, [0, durationInFrames], [0, 56]);
  const cloudDriftReverse = interpolate(frame, [0, durationInFrames], [0, -28]);

  // Subtle river current motion (horizontal phase shift + gentle vertical bob)
  const riverShiftA = interpolate(frame, [0, durationInFrames], [0, 80]);
  const riverShiftB = interpolate(frame, [0, durationInFrames], [0, -54]);
  const riverBob = Math.sin((frame / fps) * Math.PI * 1.4) * 1.6;

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(180deg, #f8fafc 0%, #ffffff 52%, #f8fafc 100%)",
        fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Subtle documentary grid / paper framing */}
      <div
        style={{
          position: "absolute",
          inset: 36,
          border: "1px solid #e2e8f0",
          borderRadius: 12,
          pointerEvents: "none",
        }}
      />

      {/* Camera rig */}
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
          paddingTop: 74,
          paddingBottom: 56,
          transform: `translate3d(${panX}px, ${panY}px, 0) scale(${zoom})`,
          transformOrigin: "center 56%",
        }}
      >
        {/* Documentary Header */}
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleTranslateY}px)`,
            textAlign: "center",
            maxWidth: 1320,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              marginBottom: 14,
            }}
          >
            <span
              style={{
                display: "inline-block",
                width: ruleWidth,
                height: 2,
                backgroundColor: "#2563eb",
              }}
            />
            <span
              style={{
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#2563eb",
              }}
            >
              Structural Engineering Overview
            </span>
            <span
              style={{
                display: "inline-block",
                width: ruleWidth,
                height: 2,
                backgroundColor: "#2563eb",
              }}
            />
          </div>

          <h1
            style={{
              fontSize: 64,
              fontWeight: 700,
              color: "#0f172a",
              margin: 0,
              letterSpacing: "-0.025em",
              lineHeight: 1.08,
            }}
          >
            {title}
          </h1>
          <p
            style={{
              fontSize: 26,
              fontWeight: 500,
              color: "#475569",
              marginTop: 12,
              marginBottom: 0,
            }}
          >
            {subtitle}
          </p>
        </div>

        {/* Detailed Documentary Suspension Bridge Scene */}
        <svg
          width="1560"
          height="620"
          viewBox="0 0 1440 560"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Detailed Suspension Bridge Documentary Illustration"
        >
          <defs>
            <linearGradient id="riverFill" x1="0" y1="430" x2="0" y2="560" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#dbeafe" />
              <stop offset="100%" stopColor="#eff6ff" />
            </linearGradient>
            <linearGradient id="towerGrad" x1="0" y1="90" x2="0" y2="435" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1e3a8a" />
              <stop offset="100%" stopColor="#172554" />
            </linearGradient>
            <clipPath id="riverClip">
              <rect x="0" y="430" width="1440" height="130" rx="8" />
            </clipPath>
          </defs>

          {/* Subtle documentary horizon guide */}
          <line
            x1="40"
            y1="430"
            x2="1400"
            y2="430"
            stroke="#cbd5e1"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />

          {/* Slowly drifting minimalist clouds */}
          <g opacity="0.65" transform={`translate(${cloudDriftSlow}, 0)`}>
            <path
              d="M 130 82 H 265 C 276 82 284 74 284 64 C 284 55 277 48 268 47 C 264 33 251 24 235 24 C 221 24 209 32 204 44 C 200 42 195 41 190 41 C 175 41 163 52 162 66 C 151 67 142 74 130 82 Z"
              fill="#e2e8f0"
            />
          </g>
          <g opacity="0.5" transform={`translate(${cloudDriftMed}, 0)`}>
            <path
              d="M 650 66 H 800 C 810 66 818 59 818 50 C 818 42 811 35 802 34 C 797 22 785 14 770 14 C 756 14 744 22 739 33 C 734 31 729 30 723 30 C 708 30 696 40 694 53 C 680 54 667 59 650 66 Z"
              fill="#e2e8f0"
            />
          </g>
          <g opacity="0.55" transform={`translate(${cloudDriftReverse}, 0)`}>
            <path
              d="M 1110 88 H 1245 C 1255 88 1263 81 1263 72 C 1263 63 1256 56 1247 55 C 1243 43 1231 35 1217 35 C 1205 35 1194 42 1189 52 C 1184 50 1179 49 1174 49 C 1161 49 1150 58 1148 70 C 1135 71 1124 78 1110 88 Z"
              fill="#e2e8f0"
            />
          </g>

          {/* River water body */}
          <rect
            x="24"
            y="430"
            width="1392"
            height="122"
            rx="10"
            fill="url(#riverFill)"
          />

          {/* Subtle river currents clipped inside water body */}
          <g clipPath="url(#riverClip)">
            <g transform={`translate(${riverShiftA - 120}, ${riverBob})`}>
              <path
                d="M -120 448 Q -40 442, 40 448 T 200 448 T 360 448 T 520 448 T 680 448 T 840 448 T 1000 448 T 1160 448 T 1320 448 T 1480 448 T 1640 448"
                stroke="#93c5fd"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.7"
              />
              <path
                d="M -60 492 Q 30 487, 120 492 T 300 492 T 480 492 T 660 492 T 840 492 T 1020 492 T 1200 492 T 1380 492 T 1560 492"
                stroke="#bfdbfe"
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity="0.85"
              />
            </g>
            <g transform={`translate(${riverShiftB + 40}, ${-riverBob * 0.7})`}>
              <path
                d="M 0 468 Q 90 463, 180 468 T 360 468 T 540 468 T 720 468 T 900 468 T 1080 468 T 1260 468 T 1440 468 T 1620 468"
                stroke="#60a5fa"
                strokeWidth="2"
                strokeLinecap="round"
                opacity="0.45"
              />
              {/* Drifting surface highlights */}
              {[120, 340, 560, 780, 990, 1210].map((rx, idx) => (
                <line
                  key={rx}
                  x1={rx}
                  y1={444 + (idx % 3) * 18}
                  x2={rx + 46}
                  y2={444 + (idx % 3) * 18}
                  stroke="#ffffff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  opacity="0.8"
                />
              ))}
            </g>
          </g>

          {/* Left & Right Riverbanks */}
          <path
            d="M 24 342 L 156 342 L 228 430 L 24 430 Z"
            fill="#e2e8f0"
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />
          <path
            d="M 1416 342 L 1284 342 L 1212 430 L 1416 430 Z"
            fill="#e2e8f0"
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />

          {/* Concrete Anchorages (Abutments) */}
          <g>
            <path
              d="M 76 334 H 138 V 382 H 68 L 76 334 Z"
              fill="#475569"
              stroke="#334155"
              strokeWidth="1.5"
            />
            <rect x="72" y="328" width="66" height="8" rx="2" fill="#334155" />
            <circle cx="120" cy="338" r="4.5" fill="#2563eb" />

            <path
              d="M 1302 334 H 1364 L 1372 382 H 1302 V 334 Z"
              fill="#475569"
              stroke="#334155"
              strokeWidth="1.5"
            />
            <rect x="1302" y="328" width="66" height="8" rx="2" fill="#334155" />
            <circle cx="1320" cy="338" r="4.5" fill="#2563eb" />
          </g>

          {/* Vertical Suspender Hangers */}
          <g>
            {LEFT_SUSPENDERS.map((x) => {
              const topY = leftCableY(x);
              return (
                <g key={`ls-${x}`}>
                  <line
                    x1={x}
                    y1={topY}
                    x2={x}
                    y2={334}
                    stroke="#60a5fa"
                    strokeWidth="2.2"
                  />
                  <circle cx={x} cy={topY} r="2.6" fill="#1d4ed8" />
                </g>
              );
            })}
            {CENTER_SUSPENDERS.map((x) => {
              const topY = centerCableY(x);
              return (
                <g key={`cs-${x}`}>
                  <line
                    x1={x}
                    y1={topY}
                    x2={x}
                    y2={334}
                    stroke="#60a5fa"
                    strokeWidth="2.2"
                  />
                  <circle cx={x} cy={topY} r="2.6" fill="#1d4ed8" />
                </g>
              );
            })}
            {RIGHT_SUSPENDERS.map((x) => {
              const topY = rightCableY(x);
              return (
                <g key={`rs-${x}`}>
                  <line
                    x1={x}
                    y1={topY}
                    x2={x}
                    y2={334}
                    stroke="#60a5fa"
                    strokeWidth="2.2"
                  />
                  <circle cx={x} cy={topY} r="2.6" fill="#1d4ed8" />
                </g>
              );
            })}
          </g>

          {/* Main Suspension Cables (Catenary / Parabolic curves) */}
          <path
            d="M 120 338 Q 270 255 420 92 Q 720 536 1020 92 Q 1170 255 1320 338"
            stroke="#2563eb"
            strokeWidth="5.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 120 338 Q 270 255 420 92 Q 720 536 1020 92 Q 1170 255 1320 338"
            stroke="#93c5fd"
            strokeWidth="1.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />

          {/* Left and Right Twin-Column Structural Towers + Caisson Piers */}
          {[420, 1020].map((cx) => (
            <g key={`tower-${cx}`}>
              {/* Submerged/Waterline Caisson Pier */}
              <rect
                x={cx - 32}
                y={422}
                width="64"
                height="32"
                rx="4"
                fill="#475569"
              />
              <rect
                x={cx - 26}
                y={384}
                width="52"
                height="40"
                rx="3"
                fill="#64748b"
              />
              <line
                x1={cx - 34}
                y1={430}
                x2={cx + 34}
                y2={430}
                stroke="#93c5fd"
                strokeWidth="2.5"
                opacity="0.8"
              />

              {/* Tower Diagonal Bracing */}
              <line
                x1={cx - 12}
                y1={130}
                x2={cx + 12}
                y2={195}
                stroke="#3b82f6"
                strokeWidth="2.5"
              />
              <line
                x1={cx + 12}
                y1={130}
                x2={cx - 12}
                y2={195}
                stroke="#3b82f6"
                strokeWidth="2.5"
              />
              <line
                x1={cx - 12}
                y1={205}
                x2={cx + 12}
                y2={334}
                stroke="#3b82f6"
                strokeWidth="2.5"
              />
              <line
                x1={cx + 12}
                y1={205}
                x2={cx - 12}
                y2={334}
                stroke="#3b82f6"
                strokeWidth="2.5"
              />

              {/* Twin Steel Tower Columns */}
              <rect
                x={cx - 17}
                y={94}
                width="11"
                height="294"
                rx="2"
                fill="url(#towerGrad)"
              />
              <rect
                x={cx + 6}
                y={94}
                width="11"
                height="294"
                rx="2"
                fill="url(#towerGrad)"
              />

              {/* Portal Crossbars */}
              <rect
                x={cx - 21}
                y={120}
                width="42"
                height="11"
                rx="2"
                fill="#1d4ed8"
              />
              <rect
                x={cx - 20}
                y={195}
                width="40"
                height="10"
                rx="2"
                fill="#1d4ed8"
              />
              <rect
                x={cx - 22}
                y={372}
                width="44"
                height="12"
                rx="2"
                fill="#1e293b"
              />

              {/* Cable Saddle Cap */}
              <rect
                x={cx - 20}
                y={88}
                width="40"
                height="8"
                rx="3"
                fill="#0f172a"
              />
            </g>
          ))}

          {/* Bridge Deck, Guardrails & Warren Truss Structure */}
          <g>
            {/* Subtle deck light posts */}
            {LAMP_POSTS.map((lx) => (
              <g key={`lamp-${lx}`}>
                <line
                  x1={lx}
                  y1={318}
                  x2={lx}
                  y2={334}
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                />
                <circle cx={lx} cy={317} r="2" fill="#f59e0b" />
              </g>
            ))}

            {/* Guardrail */}
            <line
              x1="120"
              y1="328"
              x2="1320"
              y2="328"
              stroke="#64748b"
              strokeWidth="1.5"
            />
            {/* Top roadway chord */}
            <rect
              x="120"
              y="334"
              width="1200"
              height="7"
              rx="2"
              fill="#0f172a"
            />
            {/* Warren truss diagonals */}
            <path
              d={TRUSS_PATH}
              stroke="#334155"
              strokeWidth="2"
              fill="none"
            />
            {/* Bottom truss chord */}
            <rect
              x="120"
              y="356"
              width="1200"
              height="4.5"
              rx="2"
              fill="#1e293b"
            />
          </g>

          {/* Animated Documentary Callout Labels */}
          {showLabels &&
            CALLOUTS.map((c) => {
              const progress = spring({
                frame: frame - c.startFrame,
                fps,
                config: {
                  damping: 18,
                  stiffness: 120,
                  mass: 0.7,
                },
              });
              const opacity = interpolate(
                frame,
                [c.startFrame, c.startFrame + 12],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
              const lineLength =
                Math.hypot(c.elbowX - c.targetX, c.elbowY - c.targetY) + 12;
              const dashOffset = interpolate(progress, [0, 1], [lineLength, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              const boxLift = interpolate(progress, [0, 1], [8, 0]);

              return (
                <g key={c.id} opacity={opacity}>
                  {/* Target anchor ring */}
                  <circle
                    cx={c.targetX}
                    cy={c.targetY}
                    r={6 * progress}
                    fill="#2563eb"
                    opacity="0.2"
                  />
                  <circle
                    cx={c.targetX}
                    cy={c.targetY}
                    r={3.5 * progress}
                    fill="#2563eb"
                  />

                  {/* Leader line */}
                  <path
                    d={`M ${c.targetX} ${c.targetY} L ${c.elbowX} ${c.elbowY}`}
                    stroke="#2563eb"
                    strokeWidth="2"
                    strokeDasharray={lineLength}
                    strokeDashoffset={dashOffset}
                    strokeLinecap="round"
                  />

                  {/* Callout pill */}
                  <g transform={`translate(0, ${boxLift})`}>
                    <rect
                      x={c.boxX}
                      y={c.boxY}
                      width={c.boxWidth}
                      height="46"
                      rx="8"
                      fill="#ffffff"
                      stroke="#cbd5e1"
                      strokeWidth="1.5"
                    />
                    <rect
                      x={c.boxX}
                      y={c.boxY}
                      width="4"
                      height="46"
                      rx="2"
                      fill="#2563eb"
                    />
                    <text
                      x={c.boxX + 14}
                      y={c.boxY + 20}
                      fill="#0f172a"
                      fontSize="12.5"
                      fontWeight="700"
                      letterSpacing="0.08em"
                    >
                      {c.label}
                    </text>
                    <text
                      x={c.boxX + 14}
                      y={c.boxY + 36}
                      fill="#64748b"
                      fontSize="11.5"
                      fontWeight="500"
                    >
                      {c.sublabel}
                    </text>
                  </g>
                </g>
              );
            })}
        </svg>
      </div>
    </AbsoluteFill>
  );
};
