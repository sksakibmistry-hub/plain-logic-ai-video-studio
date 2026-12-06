import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { OverlayTheme, TextPlacement } from "./mediaValidation";

type SceneTextOverlayProps = {
  kicker?: string;
  title?: string;
  subtitle?: string;
  animatedText?: string[] | string;
  placement?: TextPlacement;
  theme?: OverlayTheme;
  durationInFrames: number;
};

export const SceneTextOverlay: React.FC<SceneTextOverlayProps> = ({
  kicker,
  title,
  subtitle,
  animatedText,
  placement = "bottomLeft",
  theme = "dark",
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  const lines = Array.isArray(animatedText)
    ? animatedText
    : animatedText
      ? [animatedText]
      : [];

  if (!kicker && !title && !subtitle && lines.length === 0) {
    return null;
  }

  const enterOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enterY = interpolate(frame, [0, 20], [20, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const exitOpacity = interpolate(
    frame,
    [Math.max(0, durationInFrames - 12), durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const isDark = theme === "dark";
  const textColor = isDark ? "#f8fafc" : "#0f172a";
  const subColor = isDark ? "#cbd5e1" : "#334155";
  const accentColor = isDark ? "#60a5fa" : "#2563eb";

  const justifyContent =
    placement === "center"
      ? "center"
      : placement === "topLeft"
        ? "flex-start"
        : "flex-end";
  const alignItems = placement === "center" ? "center" : "flex-start";
  const textAlign = placement === "center" ? "center" : "left";

  const scrimGradient =
    placement === "center"
      ? isDark
        ? "radial-gradient(circle at center, rgba(15,23,42,0.58) 0%, rgba(15,23,42,0.22) 70%)"
        : "radial-gradient(circle at center, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.25) 75%)"
      : placement === "topLeft"
        ? isDark
          ? "linear-gradient(180deg, rgba(15,23,42,0.72) 0%, rgba(15,23,42,0) 58%)"
          : "linear-gradient(180deg, rgba(255,255,255,0.88) 0%, rgba(255,255,255,0) 58%)"
        : isDark
          ? "linear-gradient(0deg, rgba(15,23,42,0.78) 0%, rgba(15,23,42,0.35) 38%, rgba(15,23,42,0) 68%)"
          : "linear-gradient(0deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.5) 42%, rgba(255,255,255,0) 72%)";

  return (
    <AbsoluteFill
      style={{
        background: scrimGradient,
        justifyContent,
        alignItems,
        padding: "76px 96px",
        fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: placement === "center" ? 1280 : 1120,
          textAlign,
          opacity: enterOpacity * exitOpacity,
          transform: `translateY(${enterY}px)`,
        }}
      >
        {kicker && (
          <div
            style={{
              display: "inline-block",
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: accentColor,
              marginBottom: 14,
            }}
          >
            {kicker}
          </div>
        )}

        {title && (
          <h2
            style={{
              fontSize: placement === "center" ? 70 : 58,
              fontWeight: 700,
              color: textColor,
              margin: 0,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            {title}
          </h2>
        )}

        {subtitle && (
          <p
            style={{
              fontSize: 30,
              fontWeight: 500,
              color: subColor,
              marginTop: 14,
              marginBottom: 0,
              lineHeight: 1.35,
            }}
          >
            {subtitle}
          </p>
        )}

        {lines.length > 0 && (
          <div
            style={{
              marginTop: 22,
              display: "flex",
              flexDirection: "column",
              gap: 10,
              alignItems: placement === "center" ? "center" : "flex-start",
            }}
          >
            {lines.map((line, idx) => {
              const start = 14 + idx * 10;
              const lineOpacity = interpolate(
                frame,
                [start, start + 14],
                [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
              const lineX = interpolate(frame, [start, start + 14], [16, 0], {
                easing: Easing.out(Easing.cubic),
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
              return (
                <div
                  key={`${idx}-${line}`}
                  style={{
                    opacity: lineOpacity,
                    transform: `translateX(${lineX}px)`,
                    backgroundColor: isDark
                      ? "rgba(15, 23, 42, 0.72)"
                      : "rgba(255, 255, 255, 0.9)",
                    borderLeft: `4px solid ${accentColor}`,
                    borderRadius: 6,
                    padding: "10px 18px",
                    fontSize: 25,
                    fontWeight: 500,
                    color: textColor,
                  }}
                >
                  {line}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
