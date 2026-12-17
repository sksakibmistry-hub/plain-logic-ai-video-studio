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
  boxWidth = 250,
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
    Math.hypot(boxX - elbowX, boxY + 28 - elbowY);
  const dashOffset = interpolate(appear, [0, 1], [lineLen, 0]);
  const pulseR = 6 + Math.sin(frame * 0.18) * 2.5;

  return (
    <g opacity={Math.min(1, appear * 1.4)}>
      <circle cx={targetX} cy={targetY} r={pulseR + 6} fill={accent} opacity="0.22" />
      <circle cx={targetX} cy={targetY} r="6.5" fill={accent} stroke="#ffffff" strokeWidth="2.5" />

      <polyline
        points={`${targetX},${targetY} ${elbowX},${elbowY} ${boxX},${boxY + 28}`}
        fill="none"
        stroke={accent}
        strokeWidth="2.8"
        strokeDasharray={lineLen}
        strokeDashoffset={dashOffset}
      />

      <g transform={`translate(${boxX}, ${boxY})`}>
        <rect
          width={boxWidth}
          height={sublabel ? 62 : 42}
          rx="12"
          fill="rgba(7, 17, 33, 0.92)"
          stroke={accent}
          strokeWidth="2"
        />
        <text
          x="16"
          y="25"
          fill="#ffffff"
          fontSize="16"
          fontWeight="800"
          letterSpacing="0.06em"
        >
          {label}
        </text>
        {sublabel && (
          <text x="16" y="47" fill="#bae6fd" fontSize="14" fontWeight="500">
            {sublabel}
          </text>
        )}
      </g>
    </g>
  );
};

/**
 * Large, high-contrast documentary subtitle bar with highlighted keywords.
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
        left: 96,
        right: 96,
        display: "flex",
        justifyContent: "center",
        zIndex: 50,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          background:
            "linear-gradient(135deg, rgba(5, 11, 24, 0.93) 0%, rgba(12, 26, 48, 0.9) 100%)",
          border: "2px solid rgba(255, 255, 255, 0.16)",
          boxShadow: "0 18px 46px rgba(2, 6, 23, 0.65)",
          color: "#ffffff",
          padding: "16px 38px",
          borderRadius: 18,
          fontSize: 40,
          fontWeight: 700,
          lineHeight: 1.28,
          letterSpacing: "-0.01em",
          textAlign: "center",
          maxWidth: 1580,
        }}
      >
        {parts.map((part, idx) => {
          const isAccent =
            accentWord && part.toLowerCase() === accentWord.toLowerCase();
          return (
            <span
              key={idx}
              style={{
                color: isAccent ? STUDIO_THEME.colors.amberGold : "#ffffff",
                fontWeight: isAccent ? 800 : 700,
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
 * Centered floating editorial banner (replaces cluttered corner HUD cards).
 */
export const CenteredEditorialHeader: React.FC<{
  kicker?: string;
  title: string;
  highlightText?: string;
  accentColor?: string;
  opacity?: number;
}> = ({
  kicker,
  title,
  highlightText,
  accentColor = STUDIO_THEME.colors.amberGold,
  opacity = 1,
}) => {
  const parts =
    highlightText && title.toLowerCase().includes(highlightText.toLowerCase())
      ? title.split(new RegExp(`(${highlightText})`, "i"))
      : [title];

  return (
    <div
      style={{
        position: "absolute",
        top: 44,
        left: 120,
        right: 120,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        opacity,
        pointerEvents: "none",
      }}
    >
      {kicker && (
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "6px 18px",
            borderRadius: 999,
            backgroundColor: "rgba(7, 17, 33, 0.72)",
            border: "1.5px solid rgba(255, 255, 255, 0.18)",
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#e2e8f0",
            marginBottom: 12,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: accentColor,
            }}
          />
          {kicker}
        </div>
      )}
      <div
        style={{
          fontSize: 52,
          fontWeight: 900,
          color: "#ffffff",
          letterSpacing: "-0.02em",
          lineHeight: 1.12,
          textShadow: "0 10px 28px rgba(2, 6, 23, 0.65)",
        }}
      >
        {parts.map((part, idx) => {
          const isHl =
            highlightText &&
            part.toLowerCase() === highlightText.toLowerCase();
          return isHl ? (
            <span
              key={idx}
              style={{
                backgroundColor: accentColor,
                color: "#071121",
                padding: "2px 14px",
                borderRadius: 10,
                margin: "0 4px",
                textShadow: "none",
              }}
            >
              {part}
            </span>
          ) : (
            <span key={idx}>{part}</span>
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
