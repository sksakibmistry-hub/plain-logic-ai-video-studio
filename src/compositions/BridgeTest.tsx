import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type BridgeTestProps = {
  title: string;
  subtitle: string;
};

export const BridgeTest: React.FC<BridgeTestProps> = ({ title, subtitle }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Smooth zoom across the entire clip
  const zoom = interpolate(frame, [0, durationInFrames], [1, 1.12], {
    easing: Easing.inOut(Easing.ease),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Gentle fade and upward slide for the title
  const titleOpacity = interpolate(frame, [0, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const titleTranslateY = interpolate(frame, [0, 24], [24, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#ffffff",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          transform: `scale(${zoom})`,
          transformOrigin: "center center",
        }}
      >
        <div
          style={{
            opacity: titleOpacity,
            transform: `translateY(${titleTranslateY}px)`,
            textAlign: "center",
            marginBottom: 40,
          }}
        >
          <h1
            style={{
              fontSize: 72,
              fontWeight: 700,
              color: "#111827",
              margin: 0,
              letterSpacing: "-0.02em",
            }}
          >
            {title}
          </h1>
          <p
            style={{
              fontSize: 30,
              fontWeight: 500,
              color: "#4b5563",
              marginTop: 16,
              marginBottom: 0,
            }}
          >
            {subtitle}
          </p>
        </div>

        {/* Minimalist vector suspension bridge illustration */}
        <svg
          width="1120"
          height="420"
          viewBox="0 0 1120 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Bridge Illustration"
        >
          {/* Water lines */}
          <path
            d="M40 340 Q 160 325, 280 340 T 520 340 T 760 340 T 1000 340 L 1080 340"
            stroke="#93c5fd"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M120 375 Q 240 362, 360 375 T 600 375 T 840 375 T 1000 375"
            stroke="#bfdbfe"
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* Main suspension cables */}
          <path
            d="M80 270 Q 200 220, 320 90 Q 560 270, 800 90 Q 920 220, 1040 270"
            stroke="#2563eb"
            strokeWidth="7"
            fill="none"
          />

          {/* Vertical suspender cables */}
          {[180, 240, 400, 480, 560, 640, 720, 880, 940].map((x) => {
            const topY =
              x < 320
                ? 270 - ((x - 80) / 240) * 145
                : x > 800
                  ? 270 - ((1040 - x) / 240) * 145
                  : 90 + Math.sin(((x - 320) / 480) * Math.PI) * 90;
            return (
              <line
                key={x}
                x1={x}
                y1={topY}
                x2={x}
                y2={270}
                stroke="#60a5fa"
                strokeWidth="3"
              />
            );
          })}

          {/* Left and right towers */}
          <rect x="306" y="70" width="28" height="270" rx="4" fill="#1e3a8a" />
          <rect x="786" y="70" width="28" height="270" rx="4" fill="#1e3a8a" />

          {/* Tower crossbars */}
          <rect x="302" y="135" width="36" height="12" rx="3" fill="#1d4ed8" />
          <rect x="782" y="135" width="36" height="12" rx="3" fill="#1d4ed8" />

          {/* Bridge deck */}
          <rect x="60" y="264" width="1000" height="18" rx="6" fill="#111827" />

          {/* Deck piers */}
          <rect x="300" y="282" width="40" height="58" rx="4" fill="#1e293b" />
          <rect x="780" y="282" width="40" height="58" rx="4" fill="#1e293b" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};
