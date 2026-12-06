import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  MediaLayerConfig,
  validateLocalMediaPath,
} from "./mediaValidation";

type SceneMediaLayerProps = {
  media: MediaLayerConfig;
  durationInFrames: number;
};

export const SceneMediaLayer: React.FC<SceneMediaLayerProps> = ({
  media,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const motionProgress = interpolate(frame, [0, durationInFrames], [0, 1], {
    easing: Easing.inOut(Easing.ease),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const baseScale = media.scale ?? 1;
  const baseX = media.offsetX ?? 0;
  const baseY = media.offsetY ?? 0;

  let motionScale = 1;
  let motionX = 0;
  let motionY = 0;

  switch (media.motion ?? "zoomIn") {
    case "zoomIn":
      motionScale = interpolate(motionProgress, [0, 1], [1.0, 1.08]);
      break;
    case "zoomOut":
      motionScale = interpolate(motionProgress, [0, 1], [1.08, 1.0]);
      break;
    case "panLeft":
      motionScale = 1.06;
      motionX = interpolate(motionProgress, [0, 1], [28, -28]);
      break;
    case "panRight":
      motionScale = 1.06;
      motionX = interpolate(motionProgress, [0, 1], [-28, 28]);
      break;
    case "kenBurns":
      motionScale = interpolate(motionProgress, [0, 1], [1.02, 1.1]);
      motionX = interpolate(motionProgress, [0, 1], [-18, 18]);
      motionY = interpolate(motionProgress, [0, 1], [10, -10]);
      break;
    case "none":
    default:
      break;
  }

  const posX = media.positionX ?? 50;
  const posY = media.positionY ?? 50;
  const fit = media.fit ?? "cover";

  const sharedMediaStyle: React.CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: fit,
    objectPosition: `${posX}% ${posY}%`,
    transform: `translate3d(${baseX + motionX}px, ${baseY + motionY}px, 0) scale(${baseScale * motionScale})`,
    transformOrigin: `${posX}% ${posY}%`,
  };

  if (media.type === "solid") {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: media.backgroundColor ?? "#0f172a",
        }}
      />
    );
  }

  const cleanSrc = validateLocalMediaPath(
    media.src,
    media.type,
    "media.src"
  );
  const resolvedSrc = staticFile(cleanSrc);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: media.backgroundColor ?? "#0f172a",
        overflow: "hidden",
      }}
    >
      {media.type === "image" ? (
        <Img src={resolvedSrc} style={sharedMediaStyle} />
      ) : (
        <OffthreadVideo
          src={resolvedSrc}
          startFrom={Math.round((media.startFromSeconds ?? 0) * fps)}
          muted={(media.videoVolume ?? 0) === 0}
          volume={media.videoVolume ?? 0}
          style={sharedMediaStyle}
        />
      )}
    </AbsoluteFill>
  );
};
