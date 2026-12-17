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
  backgroundMusicVolume = 0.08,
  sfxVolume = 0.34,
  showSubtitles = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const currentSec = frame / fps;

  const safeVoVol = clampVolume(voiceoverVolume, 1.0, "voiceoverVolume");
  const safeBgVol = clampVolume(
    backgroundMusicVolume,
    0.08,
    "backgroundMusicVolume"
  );
  const safeSfxVol = clampVolume(sfxVolume, 0.34, "sfxVolume");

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

      {/* Modern crisp motion-graphics SFX synced to scene & diagram beats */}
      {safeSfxVol > 0 && (
        <>
          {/* Scene 1: Title reveal ping */}
          <Sequence from={4} durationInFrames={20}>
            <Audio
              src={staticFile("audio/sfx-v2-glass-ping.mp3")}
              volume={safeSfxVol * 0.75}
            />
          </Sequence>

          {/* Scene 2: Flipcard transition -> laser tick -> +13m glass ping */}
          <Sequence from={64} durationInFrames={16}>
            <Audio
              src={staticFile("audio/sfx-v2-flipcard.mp3")}
              volume={safeSfxVol * 0.85}
            />
          </Sequence>
          <Sequence from={90} durationInFrames={10}>
            <Audio
              src={staticFile("audio/sfx-v2-laser-tick.mp3")}
              volume={safeSfxVol * 0.85}
            />
          </Sequence>
          <Sequence from={189} durationInFrames={20}>
            <Audio
              src={staticFile("audio/sfx-v2-glass-ping.mp3")}
              volume={safeSfxVol * 0.9}
            />
          </Sequence>

          {/* Scene 3: France map flipcard -> Millau pin pop -> valley zoom whoosh -> congestion button */}
          <Sequence from={262} durationInFrames={16}>
            <Audio
              src={staticFile("audio/sfx-v2-flipcard.mp3")}
              volume={safeSfxVol * 0.85}
            />
          </Sequence>
          <Sequence from={350} durationInFrames={12}>
            <Audio
              src={staticFile("audio/sfx-v2-bubble-pop.mp3")}
              volume={safeSfxVol * 0.95}
            />
          </Sequence>
          <Sequence from={408} durationInFrames={18}>
            <Audio
              src={staticFile("audio/sfx-v2-soft-whoosh.mp3")}
              volume={safeSfxVol * 0.75}
            />
          </Sequence>
          <Sequence from={542} durationInFrames={10}>
            <Audio
              src={staticFile("audio/sfx-v2-button.mp3")}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>

          {/* Scene 4: DSLR shutter snap on aerial photo reveal */}
          <Sequence from={678} durationInFrames={12}>
            <Audio
              src={staticFile("audio/sfx-v2-shutter.mp3")}
              volume={safeSfxVol * 0.95}
            />
          </Sequence>

          {/* Scene 5: Soft transition -> 7 piers pop sequence -> steel deck flipcard -> 7 pylons pop -> diagonal cables burst */}
          <Sequence from={780} durationInFrames={16}>
            <Audio
              src={staticFile("audio/sfx-v2-soft-whoosh.mp3")}
              volume={safeSfxVol * 0.7}
            />
          </Sequence>
          <Sequence from={790} durationInFrames={34}>
            <Audio
              src={staticFile("audio/sfx-v2-pop-seq.mp3")}
              volume={safeSfxVol * 0.9}
            />
          </Sequence>
          <Sequence from={864} durationInFrames={16}>
            <Audio
              src={staticFile("audio/sfx-v2-flipcard.mp3")}
              volume={safeSfxVol * 0.85}
            />
          </Sequence>
          <Sequence from={938} durationInFrames={34}>
            <Audio
              src={staticFile("audio/sfx-v2-pop-seq.mp3")}
              volume={safeSfxVol * 0.85}
            />
          </Sequence>
          <Sequence from={996} durationInFrames={28}>
            <Audio
              src={staticFile("audio/sfx-v2-keycap-burst.mp3")}
              volume={safeSfxVol * 0.75}
            />
          </Sequence>

          {/* Scene 6: Cable-stayed diagram transition + callout clicks */}
          <Sequence from={1104} durationInFrames={16}>
            <Audio
              src={staticFile("audio/sfx-v2-soft-whoosh.mp3")}
              volume={safeSfxVol * 0.75}
            />
          </Sequence>
          <Sequence from={1114} durationInFrames={12}>
            <Audio
              src={staticFile("audio/sfx-v2-ui-click.mp3")}
              volume={safeSfxVol * 0.9}
            />
          </Sequence>
          <Sequence from={1128} durationInFrames={10}>
            <Audio
              src={staticFile("audio/sfx-v2-button.mp3")}
              volume={safeSfxVol * 0.85}
            />
          </Sequence>
          <Sequence from={1142} durationInFrames={10}>
            <Audio
              src={staticFile("audio/sfx-v2-pop.mp3")}
              volume={safeSfxVol * 0.9}
            />
          </Sequence>

          {/* Scene 7: DSLR shutter on panoramic finale -> laser tick -> success bell */}
          <Sequence from={1204} durationInFrames={12}>
            <Audio
              src={staticFile("audio/sfx-v2-shutter.mp3")}
              volume={safeSfxVol * 0.95}
            />
          </Sequence>
          <Sequence from={1222} durationInFrames={10}>
            <Audio
              src={staticFile("audio/sfx-v2-laser-tick.mp3")}
              volume={safeSfxVol * 0.85}
            />
          </Sequence>
          <Sequence from={1310} durationInFrames={26}>
            <Audio
              src={staticFile("audio/sfx-v2-success-bell.mp3")}
              volume={safeSfxVol * 0.95}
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
