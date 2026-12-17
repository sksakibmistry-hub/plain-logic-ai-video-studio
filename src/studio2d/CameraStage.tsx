import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { EASE_CAMERA_GLIDE } from "./theme";

export type CameraKeyframe = {
  frame: number;
  x?: number;
  y?: number;
  zoom?: number;
  rotateDeg?: number;
};

type CameraContextValue = {
  x: number;
  y: number;
  zoom: number;
  rotateDeg: number;
};

const CameraContext = React.createContext<CameraContextValue>({
  x: 0,
  y: 0,
  zoom: 1,
  rotateDeg: 0,
});

/**
 * Pure-2D keyframed camera evaluator (translate + zoom + subtle tilt).
 */
export const evaluateCamera = (
  frame: number,
  keyframes: CameraKeyframe[]
): CameraContextValue => {
  if (keyframes.length === 0) {
    return { x: 0, y: 0, zoom: 1, rotateDeg: 0 };
  }
  if (keyframes.length === 1 || frame <= keyframes[0].frame) {
    const k = keyframes[0];
    return {
      x: k.x ?? 0,
      y: k.y ?? 0,
      zoom: k.zoom ?? 1,
      rotateDeg: k.rotateDeg ?? 0,
    };
  }
  const last = keyframes[keyframes.length - 1];
  if (frame >= last.frame) {
    return {
      x: last.x ?? 0,
      y: last.y ?? 0,
      zoom: last.zoom ?? 1,
      rotateDeg: last.rotateDeg ?? 0,
    };
  }

  for (let i = 0; i < keyframes.length - 1; i++) {
    const a = keyframes[i];
    const b = keyframes[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      const span = Math.max(1, b.frame - a.frame);
      const t = interpolate(frame, [a.frame, b.frame], [0, 1], {
        easing: EASE_CAMERA_GLIDE,
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const lerp = (v0: number, v1: number) => v0 + (v1 - v0) * t;
      // Avoid unused warning while keeping smooth segment timing clear
      void span;
      return {
        x: lerp(a.x ?? 0, b.x ?? 0),
        y: lerp(a.y ?? 0, b.y ?? 0),
        zoom: lerp(a.zoom ?? 1, b.zoom ?? 1),
        rotateDeg: lerp(a.rotateDeg ?? 0, b.rotateDeg ?? 0),
      };
    }
  }
  return { x: 0, y: 0, zoom: 1, rotateDeg: 0 };
};

/**
 * Provides smooth 2D camera state to child ParallaxLayers (zero 3D).
 */
export const CameraStage: React.FC<{
  keyframes: CameraKeyframe[];
  children: React.ReactNode;
}> = ({ keyframes, children }) => {
  const frame = useCurrentFrame();
  const camera = evaluateCamera(frame, keyframes);

  return (
    <CameraContext.Provider value={camera}>
      <AbsoluteFill style={{ overflow: "hidden" }}>{children}</AbsoluteFill>
    </CameraContext.Provider>
  );
};

/**
 * 2D plane whose pan/zoom response scales by `depth` (0.15 = far sky,
 * 1.0 = subject plane, 1.25 = foreground) to create an illusion of 3D depth.
 */
export const ParallaxLayer: React.FC<{
  depth?: number;
  baseScale?: number;
  zIndex?: number;
  children: React.ReactNode;
}> = ({ depth = 1, baseScale = 1, zIndex = 1, children }) => {
  const camera = React.useContext(CameraContext);
  const dx = camera.x * depth;
  const dy = camera.y * depth;
  const scale = baseScale * (1 + (camera.zoom - 1) * depth);
  const rot = camera.rotateDeg * Math.min(1, depth);

  return (
    <AbsoluteFill
      style={{
        zIndex,
        transform: `translate(${dx}px, ${dy}px) scale(${scale}) rotate(${rot}deg)`,
        transformOrigin: "center center",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/**
 * Smooth 2D scene entrance/exit transition wrapper (fade, iris, or wipe).
 */
export const SceneTransitionShell: React.FC<{
  durationInFrames: number;
  fadeInFrames?: number;
  fadeOutFrames?: number;
  entrance?: "fade" | "iris" | "wipeRight" | "slideUp";
  children: React.ReactNode;
}> = ({
  durationInFrames,
  fadeInFrames = 12,
  fadeOutFrames = 12,
  entrance = "fade",
  children,
}) => {
  const frame = useCurrentFrame();

  const inProgress =
    fadeInFrames > 0
      ? interpolate(frame, [0, fadeInFrames], [0, 1], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const outOpacity =
    fadeOutFrames > 0
      ? interpolate(
          frame,
          [Math.max(0, durationInFrames - fadeOutFrames), durationInFrames],
          [1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        )
      : 1;

  let clipPath: string | undefined;
  let translateY = 0;
  let opacity = inProgress * outOpacity;

  if (entrance === "iris") {
    const radius = interpolate(inProgress, [0, 1], [0, 120]);
    clipPath = `circle(${radius}% at 50% 50%)`;
    opacity = outOpacity;
  } else if (entrance === "wipeRight") {
    const rightInset = interpolate(inProgress, [0, 1], [100, 0]);
    clipPath = `inset(0% ${rightInset}% 0% 0%)`;
    opacity = outOpacity;
  } else if (entrance === "slideUp") {
    translateY = interpolate(inProgress, [0, 1], [42, 0]);
  }

  return (
    <AbsoluteFill
      style={{
        opacity,
        clipPath,
        transform: translateY !== 0 ? `translateY(${translateY}px)` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
