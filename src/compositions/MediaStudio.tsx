import React from "react";
import {
  AbsoluteFill,
  Audio,
  CalculateMetadataFunction,
  Easing,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AudioTrackLayer } from "../components/AudioTrackLayer";
import { SceneMediaLayer } from "../components/SceneMediaLayer";
import { SceneTextOverlay } from "../components/SceneTextOverlay";
import {
  ComputedSceneTiming,
  MediaStudioProps,
  clampVolume,
  validateAndComputeTimeline,
  validateLocalMediaPath,
} from "../components/mediaValidation";

export const calculateMediaStudioMetadata: CalculateMetadataFunction<
  MediaStudioProps
> = ({ props }) => {
  const fps = 30;
  const { totalDurationInFrames } = validateAndComputeTimeline(
    props,
    fps,
    true
  );
  return {
    durationInFrames: totalDurationInFrames,
    fps,
    width: 1920,
    height: 1080,
  };
};

const SceneContainer: React.FC<{
  timing: ComputedSceneTiming;
  isFirst: boolean;
  isLast: boolean;
}> = ({ timing, isFirst, isLast }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { scene, durationInFrames, transitionFrames } = timing;
  const transition = scene.transition ?? (isFirst ? "fade" : "crossfade");

  let opacity = 1;
  let translateY = 0;

  if (transition !== "none" && transitionFrames > 0) {
    const inOpacity = interpolate(frame, [0, transitionFrames], [0, 1], {
      easing: Easing.out(Easing.cubic),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const outOpacity = isLast
      ? interpolate(
          frame,
          [Math.max(0, durationInFrames - transitionFrames), durationInFrames],
          [1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        )
      : 1;
    opacity = inOpacity * outOpacity;

    if (transition === "slideUp") {
      translateY = interpolate(frame, [0, transitionFrames], [70, 0], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
  }

  const sceneVoSrc = scene.voiceover
    ? staticFile(
        validateLocalMediaPath(
          scene.voiceover.src,
          "audio",
          `${scene.id}.voiceover.src`
        )
      )
    : null;
  const sceneVoVolume = scene.voiceover
    ? clampVolume(scene.voiceover.volume, 0.95, `${scene.id}.voiceover.volume`)
    : 0;
  const sceneVoDelay = Math.round((scene.voiceover?.delaySeconds ?? 0) * fps);

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <SceneMediaLayer
        media={scene.media}
        durationInFrames={durationInFrames}
      />
      <SceneTextOverlay
        kicker={scene.kicker}
        title={scene.title}
        subtitle={scene.subtitle}
        animatedText={scene.animatedText}
        placement={scene.textPlacement}
        theme={scene.theme}
        durationInFrames={durationInFrames}
      />
      {sceneVoSrc && (
        <Sequence from={sceneVoDelay}>
          <Audio src={sceneVoSrc} volume={sceneVoVolume} />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};

export const MediaStudio: React.FC<MediaStudioProps> = (props) => {
  const { fps } = useVideoConfig();
  const { timings } = validateAndComputeTimeline(props, fps, false);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: props.defaultBackgroundColor ?? "#0f172a",
      }}
    >
      <AudioTrackLayer
        backgroundMusic={props.backgroundMusic}
        voiceover={props.voiceover}
      />

      {timings.map((timing, index) => (
        <Sequence
          key={`${timing.scene.id}-${index}`}
          from={timing.startFrame}
          durationInFrames={timing.durationInFrames}
        >
          <SceneContainer
            timing={timing}
            isFirst={index === 0}
            isLast={index === timings.length - 1}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
