import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { clampVolume } from "../components/mediaValidation";
import { DocumentaryCaptionBar } from "../studio2d/primitives";
import { STUDIO_THEME } from "../studio2d/theme";
import {
  MILLAU_V2_CAPTIONS,
  MILLAU_V2_SCENES,
} from "./millauV2/millauTimeline";
import {
  HeightComparisonScene,
  IntroMistScene,
} from "./millauV2/IntroAndScaleScenes";
import { FranceMapAndBottleneckScene } from "./millauV2/MapAndValleyScenes";
import {
  CableStayedForceScene,
  PanoramicFinaleScene,
  StructuralAnatomyScene,
  ViaductRevealScene,
} from "./millauV2/EngineeringAndFinaleScenes";

export type MillauViaductV2Props = {
  title?: string;
  voiceoverVolume?: number;
  backgroundMusicVolume?: number;
  sfxVolume?: number;
  showSubtitles?: boolean;
};

export const MillauViaductV2: React.FC<MillauViaductV2Props> = ({
  title = "Millau Viaduct, France",
  voiceoverVolume = 1.0,
  backgroundMusicVolume = 0.09,
  sfxVolume = 0.2,
  showSubtitles = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const currentSec = frame / fps;

  const safeVoVol = clampVolume(voiceoverVolume, 1.0, "voiceoverVolume");
  const safeBgVol = clampVolume(
    backgroundMusicVolume,
    0.09,
    "backgroundMusicVolume"
  );
  const safeSfxVol = clampVolume(sfxVolume, 0.2, "sfxVolume");

  const activeCue = MILLAU_V2_CAPTIONS.find(
    (c) => currentSec >= c.startSec && currentSec <= c.endSec
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: STUDIO_THEME.colors.navyDeep,
        fontFamily: STUDIO_THEME.fontFamily,
      }}
    >
      {/* Voiceover track */}
      <Audio src={staticFile("audio/mb1.mp3")} volume={safeVoVol} />

      {/* Subtle background music with smooth intro/outro fades */}
      {safeBgVol > 0 && (
        <Audio
          src={staticFile("audio/sample-bg-music.mp3")}
          loop
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 40], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const fadeOut = interpolate(
              f,
              [durationInFrames - 55, durationInFrames],
              [1, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            return safeBgVol * fadeIn * fadeOut;
          }}
        />
      )}

      {/* Scene-aligned SFX */}
      {safeSfxVol > 0 && (
        <>
          <Sequence from={0} durationInFrames={45}>
            <Audio
              src={staticFile("audio/sfx-chime.wav")}
              volume={safeSfxVol * 0.85}
            />
          </Sequence>
          <Sequence from={405} durationInFrames={165}>
            <Audio
              src={staticFile("audio/sfx-highway-cc0.mp3")}
              volume={(f) => {
                const fadeIn = interpolate(f, [0, 22], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                const fadeOut = interpolate(f, [125, 165], [1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                return safeSfxVol * 0.65 * fadeIn * fadeOut;
              }}
            />
          </Sequence>
          <Sequence from={676} durationInFrames={32}>
            <Audio
              src={staticFile("audio/sfx-transition.mp3")}
              volume={safeSfxVol}
            />
          </Sequence>
          <Sequence from={780} durationInFrames={92}>
            <Audio
              src={staticFile("audio/sfx-wind.mp3")}
              volume={(f) => {
                const fadeOut = interpolate(f, [62, 92], [1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                });
                return safeSfxVol * 0.8 * fadeOut;
              }}
            />
          </Sequence>
          <Sequence from={1102} durationInFrames={32}>
            <Audio
              src={staticFile("audio/sfx-transition.mp3")}
              volume={safeSfxVol * 0.9}
            />
          </Sequence>
          <Sequence from={1204} durationInFrames={45}>
            <Audio
              src={staticFile("audio/sfx-chime.wav")}
              volume={safeSfxVol * 0.85}
            />
          </Sequence>
        </>
      )}

      {/* Layered 2D Documentary Scenes */}
      <Sequence
        from={MILLAU_V2_SCENES.intro.from}
        durationInFrames={MILLAU_V2_SCENES.intro.duration}
      >
        <IntroMistScene
          title={title}
          duration={MILLAU_V2_SCENES.intro.duration}
        />
      </Sequence>

      <Sequence
        from={MILLAU_V2_SCENES.scale.from}
        durationInFrames={MILLAU_V2_SCENES.scale.duration}
      >
        <HeightComparisonScene duration={MILLAU_V2_SCENES.scale.duration} />
      </Sequence>

      <Sequence
        from={MILLAU_V2_SCENES.mapAndValley.from}
        durationInFrames={MILLAU_V2_SCENES.mapAndValley.duration}
      >
        <FranceMapAndBottleneckScene
          duration={MILLAU_V2_SCENES.mapAndValley.duration}
        />
      </Sequence>

      <Sequence
        from={MILLAU_V2_SCENES.reveal.from}
        durationInFrames={MILLAU_V2_SCENES.reveal.duration}
      >
        <ViaductRevealScene duration={MILLAU_V2_SCENES.reveal.duration} />
      </Sequence>

      <Sequence
        from={MILLAU_V2_SCENES.anatomy.from}
        durationInFrames={MILLAU_V2_SCENES.anatomy.duration}
      >
        <StructuralAnatomyScene duration={MILLAU_V2_SCENES.anatomy.duration} />
      </Sequence>

      <Sequence
        from={MILLAU_V2_SCENES.cableStayed.from}
        durationInFrames={MILLAU_V2_SCENES.cableStayed.duration}
      >
        <CableStayedForceScene
          duration={MILLAU_V2_SCENES.cableStayed.duration}
        />
      </Sequence>

      <Sequence
        from={MILLAU_V2_SCENES.finale.from}
        durationInFrames={MILLAU_V2_SCENES.finale.duration}
      >
        <PanoramicFinaleScene duration={MILLAU_V2_SCENES.finale.duration} />
      </Sequence>

      {showSubtitles && activeCue && (
        <DocumentaryCaptionBar
          text={activeCue.text}
          accentWord={activeCue.accentWord}
        />
      )}
    </AbsoluteFill>
  );
};
