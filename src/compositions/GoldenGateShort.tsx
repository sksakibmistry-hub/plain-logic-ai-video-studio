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

export type GoldenGateShortProps = {
  title?: string;
  voiceoverVolume?: number;
  backgroundMusicVolume?: number;
  sfxVolume?: number;
  showCaptions?: boolean;
};

type CaptionCue = {
  startSec: number;
  endSec: number;
  text: string;
  highlight?: string;
};

const CAPTION_CUES: CaptionCue[] = [
  {
    startSec: 0.0,
    endSec: 4.1,
    text: "Imagine building a bridge across a stretch of water...",
    highlight: "bridge",
  },
  {
    startSec: 4.1,
    endSec: 9.0,
    text: "where strong winds, thick fog, and powerful ocean currents make construction extremely difficult.",
    highlight: "extremely difficult",
  },
  {
    startSec: 9.4,
    endSec: 14.1,
    text: "That's exactly what engineers faced when building the Golden Gate Bridge in San Francisco.",
    highlight: "Golden Gate Bridge",
  },
  {
    startSec: 14.5,
    endSec: 20.9,
    text: "Before it opened in 1937, crossing between San Francisco and Marin County meant taking a ferry.",
    highlight: "1937",
  },
  {
    startSec: 21.3,
    endSec: 23.4,
    text: "But engineers had a bigger idea.",
    highlight: "bigger idea",
  },
  {
    startSec: 23.7,
    endSec: 31.2,
    text: "They designed a suspension bridge with two enormous towers, connected by massive cables.",
    highlight: "two enormous towers",
  },
  {
    startSec: 31.6,
    endSec: 36.6,
    text: "The bridge stretches approximately 2.7 kilometres across the Golden Gate Strait.",
    highlight: "2.7 kilometres",
  },
  {
    startSec: 36.85,
    endSec: 38.4,
    text: "And here's something surprising.",
    highlight: "surprising",
  },
  {
    startSec: 38.75,
    endSec: 43.65,
    text: "Its famous international orange colour wasn't originally chosen just for decoration.",
    highlight: "international orange",
  },
  {
    startSec: 44.0,
    endSec: 47.9,
    text: "It helps the bridge remain visible through San Francisco's frequent fog.",
    highlight: "visible through",
  },
  {
    startSec: 48.3,
    endSec: 53.0,
    text: "Today, the Golden Gate Bridge is one of the most recognised bridges in the world.",
    highlight: "most recognised",
  },
  {
    startSec: 53.35,
    endSec: 58.65,
    text: "A bridge built to connect two sides became an icon known across the entire planet.",
    highlight: "entire planet",
  },
];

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

/**
 * Reusable 3D-shaded Golden Gate suspension bridge SVG with sunlit International Orange
 * front faces, deeper crimson 3D extruded side faces, stepped Art-Deco towers, and 3D deck.
 */
const GoldenGate3DSVG: React.FC<{
  towerProgress?: number;
  cableProgress?: number;
  orangeAccent?: boolean;
  fogLevel?: number;
  showSpanArc?: boolean;
  spanArcProgress?: number;
}> = ({
  towerProgress = 1,
  cableProgress = 1,
  orangeAccent = true,
  fogLevel = 0.25,
  showSpanArc = false,
  spanArcProgress = 0,
}) => {
  const frame = useCurrentFrame();
  const frontOrange = orangeAccent ? "#e04f33" : "#94a3b8";
  const sideOrange = orangeAccent ? "#8f2213" : "#475569";
  const highlightOrange = orangeAccent ? "#ff7b5c" : "#cbd5e1";

  const fogDriftA = interpolate(frame, [0, 300], [-40, 60]);
  const fogDriftB = interpolate(frame, [0, 300], [50, -50]);
  const waveShift = Math.sin(frame * 0.08) * 18;

  // 3D perspective tower coordinates in 1080x1100 viewBox
  // Left foreground tower (closer, taller/wider) at x=290; Right tower (further in 3D depth) at x=790
  const deckLeftY = 670;
  const deckRightY = 640;

  const suspenders = [
    120, 165, 210, 345, 395, 445, 495, 545, 595, 645, 695, 745, 835, 880, 925,
  ];

  // Exact parabolic curve matching `M 290 230 Q 540 905 790 285` (depth-tilted 3D perspective!)
  const mainCableY = (x: number): number => {
    if (x < 290) {
      const t = (x - 70) / 220;
      const u = 1 - t;
      return u * u * 685 + 2 * u * t * 520 + t * t * 230;
    }
    if (x > 790) {
      const t = (x - 790) / 220;
      const u = 1 - t;
      return u * u * 285 + 2 * u * t * 500 + t * t * 635;
    }
    const t = (x - 290) / 500;
    const u = 1 - t;
    return u * u * 230 + 2 * u * t * 905 + t * t * 285;
  };

  const deckY = (x: number): number =>
    deckLeftY + ((x - 290) / 500) * (deckRightY - deckLeftY);

  const renderTower3D = (
    cx: number,
    baseY: number,
    topY: number,
    halfW: number,
    depthDx: number,
    scaleP: number
  ) => {
    const curTopY = baseY - (baseY - topY) * scaleP;
    const colW = halfW * 0.48;
    return (
      <g>
        {/* Concrete 3D caisson base */}
        <polygon
          points={`${cx - halfW - 14},${baseY + 8} ${cx + halfW + 14},${baseY + 8} ${cx + halfW + 14},${baseY + 52} ${cx - halfW - 14},${baseY + 52}`}
          fill="#475569"
        />
        <polygon
          points={`${cx + halfW + 14},${baseY + 8} ${cx + halfW + 14 + depthDx},${baseY - 4} ${cx + halfW + 14 + depthDx},${baseY + 40} ${cx + halfW + 14},${baseY + 52}`}
          fill="#1e293b"
        />

        {/* 3D extruded right side shadow faces for twin columns */}
        <polygon
          points={`${cx - halfW + colW},${curTopY} ${cx - halfW + colW + depthDx},${curTopY - 8} ${cx - halfW + colW + depthDx},${baseY} ${cx - halfW + colW},${baseY + 8}`}
          fill={sideOrange}
        />
        <polygon
          points={`${cx + halfW},${curTopY} ${cx + halfW + depthDx},${curTopY - 8} ${cx + halfW + depthDx},${baseY} ${cx + halfW},${baseY + 8}`}
          fill={sideOrange}
        />

        {/* Sunlit International Orange front twin columns */}
        <rect
          x={cx - halfW}
          y={curTopY}
          width={colW}
          height={baseY - curTopY + 8}
          rx="3"
          fill={frontOrange}
        />
        <rect
          x={cx + halfW - colW}
          y={curTopY}
          width={colW}
          height={baseY - curTopY + 8}
          rx="3"
          fill={frontOrange}
        />

        {/* Sunlit left highlight strip */}
        <rect
          x={cx - halfW}
          y={curTopY}
          width={5}
          height={baseY - curTopY + 8}
          fill={highlightOrange}
          opacity="0.7"
        />

        {/* Stepped Art-Deco horizontal crossbars */}
        {[0.12, 0.3, 0.48, 0.66].map((frac) => {
          const barY = curTopY + (baseY - curTopY) * frac;
          if (barY > baseY - 20) return null;
          return (
            <g key={frac}>
              <rect
                x={cx - halfW + 2}
                y={barY}
                width={halfW * 2 - 4}
                height={18}
                rx="2"
                fill={frontOrange}
              />
              <rect
                x={cx - halfW + 2}
                y={barY + 13}
                width={halfW * 2 - 4}
                height={5}
                fill={sideOrange}
              />
            </g>
          );
        })}

        {/* Top 3D saddle cap */}
        <polygon
          points={`${cx - halfW - 6},${curTopY} ${cx + halfW + 6},${curTopY} ${cx + halfW + 6 + depthDx},${curTopY - 10} ${cx - halfW - 6 + depthDx},${curTopY - 10}`}
          fill={highlightOrange}
        />
      </g>
    );
  };

  return (
    <svg width="1080" height="1100" viewBox="0 0 1080 1100" fill="none">
      <defs>
        <linearGradient id="bayWater3D" x1="0" y1="730" x2="0" y2="1100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0e7490" />
          <stop offset="50%" stopColor="#0369a1" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* Distant Marin Headlands 3D silhouettes */}
      <path
        d="M -20 755 L 150 580 L 340 655 L 520 755 Z"
        fill="#1e3a5f"
        opacity="0.78"
      />
      <path
        d="M 620 755 L 820 560 L 1090 615 L 1090 755 Z"
        fill="#164e63"
        opacity="0.82"
      />

      {/* Deep San Francisco Bay 3D Ocean */}
      <rect x="0" y="740" width="1080" height="360" fill="url(#bayWater3D)" />
      {[775, 825, 885, 955].map((wy, idx) => (
        <path
          key={wy}
          d={`M ${-80 + waveShift * (idx % 2 === 0 ? 1 : -1)} ${wy} Q 140 ${wy - 12}, 360 ${wy} T 800 ${wy} T 1220 ${wy}`}
          stroke="#7dd3fc"
          strokeWidth={3 + idx * 0.6}
          opacity={0.35 - idx * 0.05}
          fill="none"
        />
      ))}

      {/* Back fog bank behind bridge */}
      {fogLevel > 0 && (
        <g opacity={fogLevel * 0.75} transform={`translate(${fogDriftA}, 0)`}>
          <ellipse cx="260" cy="675" rx="340" ry="62" fill="#f1f5f9" />
          <ellipse cx="780" cy="645" rx="380" ry="70" fill="#e2e8f0" />
        </g>
      )}

      {/* Back-side 3D parabolic cable (subtle depth pair) */}
      <path
        d="M 90 676 Q 310 510 308 220 Q 558 890 806 276 Q 890 490 1020 628"
        stroke={sideOrange}
        strokeWidth="6"
        fill="none"
        opacity={cableProgress * 0.75}
      />

      {/* Vertical suspender ropes */}
      {suspenders.map((x) => {
        const top = mainCableY(x);
        const bot = deckY(x);
        return (
          <line
            key={x}
            x1={x}
            y1={top}
            x2={x}
            y2={top + (bot - top) * cableProgress}
            stroke={highlightOrange}
            strokeWidth="2.8"
            opacity={cableProgress * 0.9}
          />
        );
      })}

      {/* 3D Towers (Right distant tower first, Left foreground tower second) */}
      {renderTower3D(790, 755, 285, 32, 16, towerProgress)}
      {renderTower3D(290, 780, 230, 42, 22, towerProgress)}

      {/* Foreground 3D Main Suspension Cable */}
      <path
        d="M 70 685 Q 190 520 290 230 Q 540 905 790 285 Q 900 500 1010 635"
        stroke={frontOrange}
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
        opacity={cableProgress}
      />
      <path
        d="M 70 682 Q 190 517 290 227 Q 540 902 790 282 Q 900 497 1010 632"
        stroke={highlightOrange}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
        opacity={cableProgress * 0.85}
      />

      {/* 3D Perspective Roadway Deck (top surface + front truss girder + 3D underside) */}
      <g opacity={towerProgress}>
        {/* Roadway top deck receding in 3D */}
        <polygon
          points={`40,${deckLeftY + 12} 1040,${deckRightY - 12} 1054,${deckRightY - 2} 54,${deckLeftY + 24}`}
          fill="#1e293b"
        />
        {/* Front International Orange stiffening truss */}
        <polygon
          points={`40,${deckLeftY + 20} 1040,${deckRightY - 4} 1040,${deckRightY + 16} 40,${deckLeftY + 46}`}
          fill={frontOrange}
        />
        {/* Shaded underside bevel */}
        <polygon
          points={`40,${deckLeftY + 46} 1040,${deckRightY + 16} 1054,${deckRightY + 22} 54,${deckLeftY + 54}`}
          fill={sideOrange}
        />
      </g>

      {/* 2.7 km glowing span measurement arc */}
      {showSpanArc && (
        <g opacity={spanArcProgress}>
          <path
            d="M 90 580 Q 540 430 990 540"
            stroke="#fde047"
            strokeWidth="5"
            strokeDasharray="14 10"
            fill="none"
          />
          <rect
            x="365"
            y="438"
            width="350"
            height="68"
            rx="16"
            fill="#0f172a"
            stroke="#fde047"
            strokeWidth="3"
          />
          <text
            x="540"
            y="482"
            textAnchor="middle"
            fill="#fde047"
            fontSize="30"
            fontWeight="800"
          >
            ≈ 2.7 KILOMETRES
          </text>
        </g>
      )}

      {/* Foreground rolling fog bank */}
      {fogLevel > 0 && (
        <g opacity={fogLevel} transform={`translate(${fogDriftB}, 0)`}>
          <ellipse cx="180" cy="760" rx="340" ry="74" fill="#ffffff" />
          <ellipse cx="560" cy="785" rx="390" ry="66" fill="#f8fafc" />
          <ellipse cx="940" cy="755" rx="330" ry="76" fill="#ffffff" />
        </g>
      )}
    </svg>
  );
};

// Scene 1 (0..275f): Stormy winds, thick fog, ocean currents
const Scene1ExtremeConditions: React.FC = () => {
  const frame = useCurrentFrame();
  const camRotateY = interpolate(frame, [0, 275], [-6, 5]);
  const camZoom = interpolate(frame, [0, 275], [1.0, 1.1]);
  const windOffset = (frame * 26) % 1200;

  return (
    <SceneFade durationInFrames={275} fadeIn={10} fadeOut={14}>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, #0f172a 0%, #164e63 48%, #0c4a6e 100%)",
          perspective: 1100,
          overflow: "hidden",
        }}
      >
        {/* Hook Header inside Shorts Safe Zone */}
        <div
          style={{
            position: "absolute",
            top: 155,
            left: 72,
            right: 72,
            textAlign: "center",
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "10px 24px",
              borderRadius: 999,
              backgroundColor: "rgba(224, 79, 51, 0.92)",
              color: "#ffffff",
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginBottom: 18,
            }}
          >
            Engineering Challenge
          </div>
          <h1
            style={{
              fontSize: 74,
              fontWeight: 900,
              color: "#ffffff",
              margin: 0,
              lineHeight: 1.06,
              textShadow: "0 8px 28px rgba(0,0,0,0.45)",
            }}
          >
            The Golden Gate Bridge
          </h1>
        </div>

        {/* 3D Tilted Stormy Strait */}
        <div
          style={{
            position: "absolute",
            top: 460,
            left: 0,
            width: 1080,
            height: 1100,
            transformStyle: "preserve-3d",
            transform: `rotateX(8deg) rotateY(${camRotateY}deg) scale(${camZoom})`,
          }}
        >
          <GoldenGate3DSVG
            towerProgress={0.42}
            cableProgress={0}
            orangeAccent={false}
            fogLevel={0.78}
          />
        </div>

        {/* Sweeping animated wind streaks */}
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {[560, 690, 840, 1020].map((y, idx) => (
            <line
              key={y}
              x1={-360 + ((windOffset + idx * 240) % 1400)}
              y1={y}
              x2={-120 + ((windOffset + idx * 240) % 1400)}
              y2={y - 16}
              stroke="#bae6fd"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.45"
            />
          ))}
        </svg>
      </AbsoluteFill>
    </SceneFade>
  );
};

// Scene 2 (262..432f): San Francisco location reveal in 3D
const Scene2SanFrancisco: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pinSpring = spring({
    frame: frame - 14,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const tilt = interpolate(frame, [0, 170], [18, 8]);
  const zoom = interpolate(frame, [0, 170], [1.0, 1.09]);

  return (
    <SceneFade durationInFrames={170} fadeIn={12} fadeOut={14}>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, #1e3a8a 0%, #0284c7 45%, #f59e0b 100%)",
          perspective: 1100,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 170,
            left: 72,
            right: 72,
            textAlign: "center",
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: "#fde047",
              marginBottom: 12,
            }}
          >
            CALIFORNIA • USA
          </div>
          <h2
            style={{
              fontSize: 70,
              fontWeight: 900,
              color: "#ffffff",
              margin: 0,
            }}
          >
            San Francisco Bay
          </h2>
        </div>

        {/* 3D Isometric Peninsula & Strait */}
        <div
          style={{
            position: "absolute",
            top: 470,
            left: 40,
            width: 1000,
            height: 900,
            transform: `rotateX(${tilt}deg) scale(${zoom})`,
          }}
        >
          <svg width="1000" height="900" viewBox="0 0 1000 900" fill="none">
            {/* Bay water slab */}
            <rect
              x="40"
              y="120"
              width="920"
              height="680"
              rx="36"
              fill="#0284c7"
              stroke="#bae6fd"
              strokeWidth="4"
            />
            {/* Marin County North landmass (3D raised) */}
            <path
              d="M 40 120 H 960 V 350 Q 640 430, 440 370 L 40 310 Z"
              fill="#15803d"
            />
            <path
              d="M 40 310 L 440 370 Q 640 430, 960 350 L 960 390 Q 640 470, 440 410 L 40 350 Z"
              fill="#14532d"
            />
            {/* San Francisco South peninsula */}
            <path
              d="M 40 560 Q 320 510, 520 570 L 960 650 V 800 H 40 Z"
              fill="#ca8a04"
            />
            <path
              d="M 40 560 Q 320 510, 520 570 L 520 605 Q 320 545, 40 595 Z"
              fill="#854d0e"
            />

            {/* Golden Gate Strait label */}
            <text
              x="500"
              y="485"
              textAnchor="middle"
              fill="#e0f2fe"
              fontSize="28"
              fontWeight="800"
              letterSpacing="0.14em"
            >
              GOLDEN GATE STRAIT
            </text>

            {/* Glowing location pin */}
            <g
              transform={`translate(470, 470) scale(${pinSpring}) translate(-470, -470)`}
            >
              <circle cx="470" cy="470" r="24" fill="#e04f33" opacity="0.35" />
              <circle cx="470" cy="470" r="12" fill="#e04f33" stroke="#ffffff" strokeWidth="4" />
              <rect
                x="315"
                y="378"
                width="310"
                height="58"
                rx="14"
                fill="#0f172a"
                stroke="#fde047"
                strokeWidth="3"
              />
              <text
                x="470"
                y="416"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="24"
                fontWeight="800"
              >
                SAN FRANCISCO
              </text>
            </g>
          </svg>
        </div>
      </AbsoluteFill>
    </SceneFade>
  );
};

// Scene 3 (420..636f): Before 1937 Ferry Crossing
const Scene3Ferry1937: React.FC = () => {
  const frame = useCurrentFrame();
  const ferryX = interpolate(frame, [0, 216], [190, 770], {
    easing: Easing.inOut(Easing.ease),
  });
  const ferryBob = Math.sin(frame * 0.2) * 8;

  return (
    <SceneFade durationInFrames={216} fadeIn={12} fadeOut={14}>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, #0ea5e9 0%, #2563eb 55%, #0f172a 100%)",
          perspective: 1000,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 165,
            left: 72,
            right: 72,
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "10px 26px",
              borderRadius: 12,
              backgroundColor: "#fde047",
              color: "#0f172a",
              fontSize: 28,
              fontWeight: 900,
              marginBottom: 16,
            }}
          >
            BEFORE 1937
          </div>
          <h2
            style={{
              fontSize: 64,
              fontWeight: 900,
              color: "#ffffff",
              margin: 0,
            }}
          >
            Ferry Crossing Only
          </h2>
        </div>

        <svg
          width="1080"
          height="920"
          viewBox="0 0 1080 920"
          style={{ position: "absolute", top: 450 }}
          fill="none"
        >
          {/* Left shore: San Francisco */}
          <path d="M 0 380 H 195 L 235 560 H 0 Z" fill="#f59e0b" />
          <text x="110" y="340" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="800">
            San Francisco
          </text>

          {/* Right shore: Marin County */}
          <path d="M 885 380 H 1080 V 560 H 845 Z" fill="#22c55e" />
          <text x="960" y="340" textAnchor="middle" fill="#ffffff" fontSize="24" fontWeight="800">
            Marin County
          </text>

          {/* Bay water */}
          <rect x="0" y="450" width="1080" height="470" fill="#0369a1" />

          {/* Animated 3D-shaded Ferry Boat */}
          <g transform={`translate(${ferryX - 95}, ${392 + ferryBob})`}>
            {/* Wake */}
            <path
              d="M -60 72 Q -20 62, 20 72"
              stroke="#bae6fd"
              strokeWidth="5"
              strokeLinecap="round"
            />
            {/* Cabin */}
            <rect x="24" y="14" width="128" height="36" rx="8" fill="#ffffff" />
            <rect x="38" y="22" width="24" height="14" rx="3" fill="#38bdf8" />
            <rect x="74" y="22" width="24" height="14" rx="3" fill="#38bdf8" />
            <rect x="110" y="22" width="24" height="14" rx="3" fill="#38bdf8" />
            {/* Smokestack */}
            <rect x="78" y="-8" width="20" height="24" rx="3" fill="#e04f33" />
            {/* Hull */}
            <polygon points="0,48 190,48 166,76 20,76" fill="#1e293b" />
            <rect x="10" y="48" width="170" height="8" fill="#fbbf24" />
          </g>
        </svg>
      </AbsoluteFill>
    </SceneFade>
  );
};

// Scene 4 (626..946f): Engineers' bigger idea -> 3D Golden Gate towers & cables rise
const Scene4Build3DBridge: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const towerRise = spring({
    frame: frame - 24,
    fps,
    config: { damping: 16, stiffness: 75 },
  });
  const cableDrop = spring({
    frame: frame - 95,
    fps,
    config: { damping: 18, stiffness: 80 },
  });
  const camRotateY = interpolate(frame, [0, 320], [-10, 10]);
  const camRotateX = interpolate(frame, [0, 320], [10, 3]);
  const zoom = interpolate(frame, [0, 320], [0.96, 1.08]);

  return (
    <SceneFade durationInFrames={320} fadeIn={12} fadeOut={14}>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, #0284c7 0%, #38bdf8 46%, #fde68a 100%)",
          perspective: 1100,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 155,
            left: 72,
            right: 72,
            textAlign: "center",
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: "#fef08a",
              marginBottom: 10,
            }}
          >
            THE BIGGER IDEA
          </div>
          <h2
            style={{
              fontSize: 64,
              fontWeight: 900,
              color: "#ffffff",
              margin: 0,
              textShadow: "0 6px 24px rgba(15,23,42,0.35)",
            }}
          >
            Twin Towers &amp; Massive Cables
          </h2>
        </div>

        <div
          style={{
            position: "absolute",
            top: 430,
            left: 0,
            width: 1080,
            height: 1100,
            transformStyle: "preserve-3d",
            transform: `rotateX(${camRotateX}deg) rotateY(${camRotateY}deg) scale(${zoom})`,
          }}
        >
          <GoldenGate3DSVG
            towerProgress={towerRise}
            cableProgress={cableDrop}
            orangeAccent={true}
            fogLevel={0.18}
          />
        </div>
      </AbsoluteFill>
    </SceneFade>
  );
};

// Scene 5 (936..1160f): 2.7 km span & "Here's something surprising"
const Scene5Span27Km: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const arcProgress = spring({
    frame: frame - 12,
    fps,
    config: { damping: 16, stiffness: 90 },
  });
  const surprisePop = spring({
    frame: frame - 155,
    fps,
    config: { damping: 12, stiffness: 140 },
  });
  const camRotateY = interpolate(frame, [0, 224], [8, -8]);
  const zoom = interpolate(frame, [0, 224], [1.02, 1.12]);

  return (
    <SceneFade durationInFrames={224} fadeIn={12} fadeOut={14}>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, #1d4ed8 0%, #0ea5e9 52%, #f97316 100%)",
          perspective: 1100,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 155,
            left: 72,
            right: 72,
            textAlign: "center",
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.18em",
              color: "#fde047",
              marginBottom: 10,
            }}
          >
            GOLDEN GATE STRAIT
          </div>
          <h2
            style={{
              fontSize: 66,
              fontWeight: 900,
              color: "#ffffff",
              margin: 0,
            }}
          >
            2.7 Kilometres Across
          </h2>
        </div>

        <div
          style={{
            position: "absolute",
            top: 430,
            left: 0,
            width: 1080,
            height: 1100,
            transformStyle: "preserve-3d",
            transform: `rotateX(6deg) rotateY(${camRotateY}deg) scale(${zoom})`,
          }}
        >
          <GoldenGate3DSVG
            towerProgress={1}
            cableProgress={1}
            orangeAccent={true}
            fogLevel={0.15}
            showSpanArc={true}
            spanArcProgress={arcProgress}
          />
        </div>

        {/* Surprise hook pop-up at ~36.9s */}
        {frame > 152 && (
          <div
            style={{
              position: "absolute",
              top: 390,
              left: 110,
              right: 110,
              padding: "24px 32px",
              borderRadius: 20,
              backgroundColor: "#0f172a",
              border: "4px solid #fde047",
              textAlign: "center",
              transform: `scale(${surprisePop})`,
              zIndex: 20,
            }}
          >
            <div
              style={{
                fontSize: 42,
                fontWeight: 900,
                color: "#fde047",
              }}
            >
              HERE&apos;S SOMETHING SURPRISING!
            </div>
          </div>
        )}
      </AbsoluteFill>
    </SceneFade>
  );
};

// Scene 6 (1150..1448f): International Orange visibility through thick fog
const Scene6InternationalOrangeFog: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame: frame - 22,
    fps,
    config: { damping: 15, stiffness: 110 },
  });
  const fogDensity = interpolate(frame, [0, 140, 298], [0.55, 0.92, 0.85]);
  const zoom = interpolate(frame, [0, 298], [1.08, 1.2]);

  return (
    <SceneFade durationInFrames={298} fadeIn={12} fadeOut={14}>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, #64748b 0%, #cbd5e1 52%, #475569 100%)",
          perspective: 1100,
          overflow: "hidden",
        }}
      >
        {/* Color Swatch Card */}
        <div
          style={{
            position: "absolute",
            top: 150,
            left: 84,
            right: 84,
            padding: "24px 30px",
            borderRadius: 20,
            backgroundColor: "rgba(15, 23, 42, 0.92)",
            border: "3px solid #e04f33",
            display: "flex",
            alignItems: "center",
            gap: 24,
            transform: `scale(${cardSpring})`,
            zIndex: 20,
          }}
        >
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 14,
              backgroundColor: "#c0362c",
              border: "3px solid #ffffff",
              flexShrink: 0,
            }}
          />
          <div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: "#ff7b5c",
                letterSpacing: "0.12em",
              }}
            >
              NOT JUST DECORATION
            </div>
            <div
              style={{
                fontSize: 40,
                fontWeight: 900,
                color: "#ffffff",
                marginTop: 4,
              }}
            >
              International Orange
            </div>
            <div style={{ fontSize: 24, color: "#cbd5e1", marginTop: 4 }}>
              Built to cut through dense coastal fog
            </div>
          </div>
        </div>

        {/* 3D Bridge glowing brightly through heavy fog */}
        <div
          style={{
            position: "absolute",
            top: 430,
            left: 0,
            width: 1080,
            height: 1100,
            transformStyle: "preserve-3d",
            transform: `rotateX(5deg) rotateY(-6deg) scale(${zoom})`,
          }}
        >
          <GoldenGate3DSVG
            towerProgress={1}
            cableProgress={1}
            orangeAccent={true}
            fogLevel={fogDensity}
          />
        </div>
      </AbsoluteFill>
    </SceneFade>
  );
};

// Scene 7 (1438..1800f): Golden-hour global icon finale
const Scene7GlobalIconFinale: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = interpolate(frame, [0, 362], [1.14, 1.0], {
    easing: Easing.out(Easing.cubic),
  });
  const camRotateY = interpolate(frame, [0, 362], [-8, 4]);
  const badgePop = spring({
    frame: frame - 18,
    fps,
    config: { damping: 16, stiffness: 100 },
  });

  return (
    <SceneFade durationInFrames={362} fadeIn={14} fadeOut={22}>
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, #1e1b4b 0%, #9f1239 36%, #ea580c 64%, #fde047 100%)",
          perspective: 1100,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 155,
            left: 72,
            right: 72,
            textAlign: "center",
            transform: `scale(${badgePop})`,
            zIndex: 20,
          }}
        >
          <div
            style={{
              display: "inline-block",
              padding: "10px 26px",
              borderRadius: 999,
              backgroundColor: "rgba(15, 23, 42, 0.85)",
              border: "2px solid #fde047",
              color: "#fde047",
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.14em",
              marginBottom: 16,
            }}
          >
            1937 — TODAY
          </div>
          <h2
            style={{
              fontSize: 68,
              fontWeight: 900,
              color: "#ffffff",
              margin: 0,
              textShadow: "0 8px 30px rgba(0,0,0,0.45)",
            }}
          >
            A Global Icon
          </h2>
        </div>

        {/* Glowing sunset sun behind bridge */}
        <div
          style={{
            position: "absolute",
            top: 560,
            left: 340,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(254,240,138,0.85) 0%, rgba(251,146,60,0.2) 60%, rgba(251,146,60,0) 75%)",
          }}
        />

        <div
          style={{
            position: "absolute",
            top: 430,
            left: 0,
            width: 1080,
            height: 1100,
            transformStyle: "preserve-3d",
            transform: `rotateX(7deg) rotateY(${camRotateY}deg) scale(${zoom})`,
          }}
        >
          <GoldenGate3DSVG
            towerProgress={1}
            cableProgress={1}
            orangeAccent={true}
            fogLevel={0.22}
          />
        </div>
      </AbsoluteFill>
    </SceneFade>
  );
};

export const GoldenGateShort: React.FC<GoldenGateShortProps> = ({
  voiceoverVolume = 1.0,
  backgroundMusicVolume = 0.14,
  sfxVolume = 0.22,
  showCaptions = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const currentSec = frame / fps;

  const safeVoVol = clampVolume(voiceoverVolume, 1.0, "voiceoverVolume");
  const safeBgVol = clampVolume(
    backgroundMusicVolume,
    0.14,
    "backgroundMusicVolume"
  );
  const safeSfxVol = clampVolume(sfxVolume, 0.22, "sfxVolume");

  const activeCue = CAPTION_CUES.find(
    (c) => currentSec >= c.startSec && currentSec <= c.endSec
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0f172a",
        fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
      }}
    >
      {/* Attached Golden Gate Bridge Voiceover */}
      <Audio src={staticFile("audio/golden-gate-vo.mp3")} volume={safeVoVol} />

      {/* Custom 60s cinematic documentary music */}
      {safeBgVol > 0 && (
        <Audio
          src={staticFile("audio/golden-gate-music.mp3")}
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

      {/* Tailored Golden Gate sound effects */}
      {safeSfxVol > 0 && (
        <>
          <Sequence from={0} durationInFrames={270}>
            <Audio src={staticFile("audio/gg-sfx-wind-waves.mp3")} volume={safeSfxVol} />
          </Sequence>
          <Sequence from={273} durationInFrames={45}>
            <Audio src={staticFile("audio/gg-sfx-chime.mp3")} volume={safeSfxVol} />
          </Sequence>
          <Sequence from={435} durationInFrames={84}>
            <Audio src={staticFile("audio/gg-sfx-ferry-horn.mp3")} volume={safeSfxVol * 0.82} />
          </Sequence>
          <Sequence from={627} durationInFrames={36}>
            <Audio src={staticFile("audio/gg-sfx-whoosh.mp3")} volume={safeSfxVol * 1.1} />
          </Sequence>
          <Sequence from={1101} durationInFrames={36}>
            <Audio src={staticFile("audio/gg-sfx-whoosh.mp3")} volume={safeSfxVol * 1.1} />
          </Sequence>
          <Sequence from={1170} durationInFrames={102}>
            <Audio src={staticFile("audio/gg-sfx-foghorn.mp3")} volume={safeSfxVol * 0.9} />
          </Sequence>
          <Sequence from={1446} durationInFrames={45}>
            <Audio src={staticFile("audio/gg-sfx-chime.mp3")} volume={safeSfxVol * 0.9} />
          </Sequence>
        </>
      )}

      <Sequence from={0} durationInFrames={275}>
        <Scene1ExtremeConditions />
      </Sequence>
      <Sequence from={262} durationInFrames={170}>
        <Scene2SanFrancisco />
      </Sequence>
      <Sequence from={420} durationInFrames={216}>
        <Scene3Ferry1937 />
      </Sequence>
      <Sequence from={626} durationInFrames={320}>
        <Scene4Build3DBridge />
      </Sequence>
      <Sequence from={936} durationInFrames={224}>
        <Scene5Span27Km />
      </Sequence>
      <Sequence from={1150} durationInFrames={298}>
        <Scene6InternationalOrangeFog />
      </Sequence>
      <Sequence from={1438} durationInFrames={362}>
        <Scene7GlobalIconFinale />
      </Sequence>

      {/* Bold YouTube Shorts Captions (positioned in 9:16 UI safe zone) */}
      {showCaptions && activeCue && (
        <div
          style={{
            position: "absolute",
            bottom: 270,
            left: 56,
            right: 92,
            display: "flex",
            justifyContent: "center",
            zIndex: 50,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(15, 23, 42, 0.88)",
              border: "2px solid rgba(255, 255, 255, 0.2)",
              color: "#ffffff",
              padding: "18px 26px",
              borderRadius: 18,
              fontSize: 38,
              fontWeight: 800,
              lineHeight: 1.28,
              textAlign: "center",
              boxShadow: "0 12px 32px rgba(0, 0, 0, 0.45)",
            }}
          >
            {activeCue.highlight &&
            activeCue.text.includes(activeCue.highlight) ? (
              <>
                {activeCue.text.split(activeCue.highlight)[0]}
                <span style={{ color: "#fb923c" }}>{activeCue.highlight}</span>
                {activeCue.text.split(activeCue.highlight)[1]}
              </>
            ) : (
              activeCue.text
            )}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
