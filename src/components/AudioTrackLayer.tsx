import React from "react";
import {
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useVideoConfig,
} from "remotion";
import {
  BackgroundMusicConfig,
  VoiceoverTrackConfig,
  clampVolume,
  validateLocalMediaPath,
} from "./mediaValidation";

type AudioTrackLayerProps = {
  backgroundMusic?: BackgroundMusicConfig;
  voiceover?: VoiceoverTrackConfig;
};

export const AudioTrackLayer: React.FC<AudioTrackLayerProps> = ({
  backgroundMusic,
  voiceover,
}) => {
  const { fps, durationInFrames } = useVideoConfig();

  const musicSrc = backgroundMusic
    ? staticFile(
        validateLocalMediaPath(
          backgroundMusic.src,
          "audio",
          "backgroundMusic.src"
        )
      )
    : null;
  const musicVolume = backgroundMusic
    ? clampVolume(backgroundMusic.volume, 0.22, "backgroundMusic.volume")
    : 0;
  const musicFadeInFrames = Math.round(
    (backgroundMusic?.fadeInSeconds ?? 1) * fps
  );
  const musicFadeOutFrames = Math.round(
    (backgroundMusic?.fadeOutSeconds ?? 1.5) * fps
  );

  const voSrc = voiceover
    ? staticFile(
        validateLocalMediaPath(voiceover.src, "audio", "voiceover.src")
      )
    : null;
  const voVolume = voiceover
    ? clampVolume(voiceover.volume, 0.95, "voiceover.volume")
    : 0;
  const voStartFrame = Math.round((voiceover?.startAtSeconds ?? 0) * fps);

  return (
    <>
      {musicSrc && (
        <Audio
          src={musicSrc}
          loop={backgroundMusic?.loop ?? true}
          volume={(f) => {
            const fadeIn =
              musicFadeInFrames > 0
                ? interpolate(f, [0, musicFadeInFrames], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                : 1;
            const fadeOutStart = Math.max(
              0,
              durationInFrames - musicFadeOutFrames
            );
            const fadeOut =
              musicFadeOutFrames > 0
                ? interpolate(f, [fadeOutStart, durationInFrames], [1, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })
                : 1;
            return musicVolume * fadeIn * fadeOut;
          }}
        />
      )}

      {voSrc && (
        <Sequence from={voStartFrame}>
          <Audio src={voSrc} volume={voVolume} />
        </Sequence>
      )}
    </>
  );
};
