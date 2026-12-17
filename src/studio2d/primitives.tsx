import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { STUDIO_THEME } from "./theme";

/**
 * Animated documentary callout badge with leader elbow and target pulse dot.
 */
export const SvgCalloutPin: React.FC<{
  startFrame: number;
  targetX: number;
  targetY: number;
  elbowX: number;
  elbowY: number;
  boxX: number;
  boxY: number;
  boxWidth?: number;
  label: string;
  sublabel?: string;
  accent?: string;
}> = ({
  startFrame,
  targetX,
  targetY,
  elbowX,
  elbowY,
  boxX,
  boxY,
  boxWidth = 220,
  label,
  sublabel,
  accent = STUDIO_THEME.colors.skyBlue,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appear = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 16, stiffness: 130 },
  });
  if (appear <= 0.01) return null;

  const lineLen =
    Math.hypot(elbowX - targetX, elbowY - targetY) +
    Math.hypot(boxX - elbowX, boxY + 26 - elbowY);
  const dashOffset = interpolate(appear, [0, 1], [lineLen, 0]);
  const pulseR = 6 + Math.sin(frame * 0.18) * 2.5;

  return (
    <g opacity={Math.min(1, appear * 1.4)}>
      <circle cx={targetX} cy={targetY} r={pulseR + 5} fill={accent} opacity="0.22" />
      <circle cx={targetX} cy={targetY} r="6" fill={accent} stroke="#ffffff" strokeWidth="2.5" />

      <polyline
        points={`${targetX},${targetY} ${elbowX},${elbowY} ${boxX},${boxY + 26}`}
        fill="none"
        stroke={accent}
        strokeWidth="2.5"
        strokeDasharray={lineLen}
        strokeDashoffset={dashOffset}
      />

      <g transform={`translate(${boxX}, ${boxY})`}>
        <rect
          width={boxWidth}
          height={sublabel ? 56 : 38}
          rx="10"
          fill="rgba(7, 17, 33, 0.9)"
          stroke={accent}
          strokeWidth="2"
        />
        <text
          x="14"
          y="23"
          fill="#ffffff"
          fontSize="15"
          fontWeight="800"
          letterSpacing="0.06em"
        >
          {label}
        </text>
        {sublabel && (
          <text x="14" y="43" fill="#bae6fd" fontSize="13" fontWeight="500">
            {sublabel}
          </text>
        )}
      </g>
    </g>
  );
};

/**
 * Clean documentary subtitle/caption bar anchored safely in lower third.
 */
export const DocumentaryCaptionBar: React.FC<{
  text: string;
  accentWord?: string;
}> = ({ text, accentWord }) => {
  const parts =
    accentWord && text.toLowerCase().includes(accentWord.toLowerCase())
      ? text.split(new RegExp(`(${accentWord})`, "i"))
      : [text];

  return (
    <div
      style={{
        position: "absolute",
        bottom: 42,
        left: 140,
        right: 140,
        display: "flex",
        justifyContent: "center",
        zIndex: 50,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background:
            "linear-gradient(135deg, rgba(7, 17, 33, 0.92) 0%, rgba(15, 34, 61, 0.88) 100%)",
          border: "1.5px solid rgba(56, 189, 248, 0.35)",
          boxShadow: "0 14px 36px rgba(2, 6, 23, 0.55)",
          color: "#f8fafc",
          padding: "14px 30px",
          borderRadius: 14,
          fontSize: 27,
          fontWeight: 600,
          lineHeight: 1.35,
          textAlign: "center",
          maxWidth: 1420,
        }}
      >
        {parts.map((part, idx) => {
          const isAccent =
            accentWord && part.toLowerCase() === accentWord.toLowerCase();
          return (
            <span
              key={idx}
              style={{
                color: isAccent ? STUDIO_THEME.colors.amberGold : "#f8fafc",
                fontWeight: isAccent ? 800 : 600,
              }}
            >
              {part}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/**
 * Animated number interpolation helper for metrics and heights.
 */
export const useAnimatedMetric = (
  startFrame: number,
  endFrame: number,
  fromValue: number,
  toValue: number
): number => {
  const frame = useCurrentFrame();
  return Math.round(
    interpolate(frame, [startFrame, endFrame], [fromValue, toValue], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
};
