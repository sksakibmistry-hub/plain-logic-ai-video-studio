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
import { STUDIO_SFX_PACK } from "../studio2d/sfxCatalog";
import { STUDIO_THEME } from "../studio2d/theme";
import {
  CANAKKALE_CAPTIONS,
  CANAKKALE_SCENES,
} from "./canakkale/canakkaleTimeline";
import {
  CanakkaleIntroScene,
  MainSpan2023Scene,
} from "./canakkale/IntroAndSpanScenes";
import {
  LengthComparisonScene,
  SuspensionVsCableStayedScene,
} from "./canakkale/ComparisonAndAnatomyScenes";
import {
  DardanellesCrossingScene,
  TributeFinaleScene,
} from "./canakkale/CrossingAndTributeScenes";

export type CanakkaleBridgeProps = {
  title?: string;
  voiceoverVolume?: number;
  backgroundMusicVolume?: number;
  sfxVolume?: number;
  showSubtitles?: boolean;
};

export const CanakkaleBridge: React.FC<CanakkaleBridgeProps> = ({
  title = "1915 Çanakkale Bridge",
  voiceoverVolume = 1.0,
  backgroundMusicVolume = 0.09,
  sfxVolume = 0.34,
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
  const safeSfxVol = clampVolume(sfxVolume, 0.34, "sfxVolume");

  const activeCue = CANAKKALE_CAPTIONS.find(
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
      <Audio src={staticFile("audio/mb2.mp3")} volume={safeVoVol} />

      {/* Documentary underscore */}
      {safeBgVol > 0 && (
        <Audio
          src={staticFile(STUDIO_SFX_PACK.music.curiousAmbience)}
          loop
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 36], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const fadeOut = interpolate(
              f,
              [durationInFrames - 60, durationInFrames],
              [1, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            return safeBgVol * fadeIn * fadeOut;
          }}
        />
      )}

      {/* Synced CC0 documentary SFX & ambience */}
      {safeSfxVol > 0 && (
        <>
          {/* Scene 1: Twilight intro */}
          <Sequence from={0} durationInFrames={100}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.ambience.windValley)}
              volume={(f) =>
                safeSfxVol *
                0.18 *
                interpolate(f, [0, 20, 75, 100], [0, 1, 1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              }
            />
          </Sequence>
          <Sequence from={4} durationInFrames={22}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.impacts.bassHitSoft)}
              volume={safeSfxVol * 0.55}
            />
          </Sequence>
          <Sequence from={10} durationInFrames={14}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.shutter)}
              volume={safeSfxVol * 0.75}
            />
          </Sequence>

          {/* Scene 2: 2,023m main span */}
          <Sequence from={86} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshFast)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={115} durationInFrames={22}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.engineering.steelLock)}
              volume={safeSfxVol * 0.5}
            />
          </Sequence>
          <Sequence from={138} durationInFrames={42}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.counterTyping)}
              volume={safeSfxVol * 0.45}
            />
          </Sequence>
          <Sequence from={190} durationInFrames={36}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.impacts.dataReveal)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>

          {/* Scene 3: 2,460m vs 4,608m comparison */}
          <Sequence from={258} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshSwipe)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={276} durationInFrames={34}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.paperSlide)}
              volume={safeSfxVol * 0.5}
            />
          </Sequence>
          <Sequence from={416} durationInFrames={32}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.markerSwipe)}
              volume={safeSfxVol * 0.55}
            />
          </Sequence>
          <Sequence from={546} durationInFrames={22}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.impacts.bassHitSoft)}
              volume={safeSfxVol * 0.6}
            />
          </Sequence>
          <Sequence from={552} durationInFrames={20}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.glassConfirm)}
              volume={safeSfxVol * 0.7}
            />
          </Sequence>

          {/* Scene 4: Photo reveal + Suspension vs Cable-Stayed anatomy */}
          <Sequence from={588} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshFast)}
              volume={safeSfxVol * 0.6}
            />
          </Sequence>
          <Sequence from={594} durationInFrames={14}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.shutter)}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>
          <Sequence from={684} durationInFrames={36}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.riserShort)}
              volume={safeSfxVol * 0.45}
            />
          </Sequence>
          <Sequence from={732} durationInFrames={20}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.cardSlideUp)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={840} durationInFrames={22}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.engineering.steelLock)}
              volume={safeSfxVol * 0.5}
            />
          </Sequence>
          <Sequence from={852} durationInFrames={12}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.popIn)}
              volume={safeSfxVol * 0.75}
            />
          </Sequence>
          <Sequence from={945} durationInFrames={12}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.uiClick)}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>
          <Sequence from={1010} durationInFrames={30}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.keycapBurst)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>

          {/* Scene 5: Dardanelles Strait map — Ferries to 6 minutes */}
          <Sequence from={1164} durationInFrames={38}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshDeep)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={1170} durationInFrames={440}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.ambience.riverFlow)}
              volume={(f) =>
                safeSfxVol *
                0.15 *
                interpolate(f, [0, 30, 400, 440], [0, 1, 1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              }
            />
          </Sequence>
          <Sequence from={1185} durationInFrames={34}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.pencilDraw)}
              volume={safeSfxVol * 0.5}
            />
          </Sequence>
          <Sequence from={1320} durationInFrames={38}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.impacts.bassHitCinematic)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={1326} durationInFrames={20}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.engineering.metalClank)}
              volume={safeSfxVol * 0.45}
            />
          </Sequence>
          <Sequence from={1462} durationInFrames={12}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.digitalTick)}
              volume={safeSfxVol * 0.7}
            />
          </Sequence>
          <Sequence from={1466} durationInFrames={20}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.glassConfirm)}
              volume={safeSfxVol * 0.75}
            />
          </Sequence>

          {/* Scene 6: 1915 Tribute & Red/White Towers Finale */}
          <Sequence from={1612} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshSwipe)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={1622} durationInFrames={14}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.shutter)}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>
          <Sequence from={1680} durationInFrames={24}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.impacts.bassHitSoft)}
              volume={safeSfxVol * 0.55}
            />
          </Sequence>
          <Sequence from={1760} durationInFrames={26}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.softBell)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
        </>
      )}

      {/* Scenes */}
      <Sequence
        from={CANAKKALE_SCENES.intro.from}
        durationInFrames={CANAKKALE_SCENES.intro.duration}
      >
        <CanakkaleIntroScene
          title={title}
          duration={CANAKKALE_SCENES.intro.duration}
        />
      </Sequence>

      <Sequence
        from={CANAKKALE_SCENES.mainSpan.from}
        durationInFrames={CANAKKALE_SCENES.mainSpan.duration}
      >
        <MainSpan2023Scene duration={CANAKKALE_SCENES.mainSpan.duration} />
      </Sequence>

      <Sequence
        from={CANAKKALE_SCENES.lengthComparison.from}
        durationInFrames={CANAKKALE_SCENES.lengthComparison.duration}
      >
        <LengthComparisonScene
          duration={CANAKKALE_SCENES.lengthComparison.duration}
        />
      </Sequence>

      <Sequence
        from={CANAKKALE_SCENES.suspensionAnatomy.from}
        durationInFrames={CANAKKALE_SCENES.suspensionAnatomy.duration}
      >
        <SuspensionVsCableStayedScene
          duration={CANAKKALE_SCENES.suspensionAnatomy.duration}
        />
      </Sequence>

      <Sequence
        from={CANAKKALE_SCENES.dardanellesCrossing.from}
        durationInFrames={CANAKKALE_SCENES.dardanellesCrossing.duration}
      >
        <DardanellesCrossingScene
          duration={CANAKKALE_SCENES.dardanellesCrossing.duration}
        />
      </Sequence>

      <Sequence
        from={CANAKKALE_SCENES.tributeFinale.from}
        durationInFrames={CANAKKALE_SCENES.tributeFinale.duration}
      >
        <TributeFinaleScene
          duration={CANAKKALE_SCENES.tributeFinale.duration}
        />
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
