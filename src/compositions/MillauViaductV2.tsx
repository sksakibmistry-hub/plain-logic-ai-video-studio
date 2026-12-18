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
      {/* Primary Voiceover */}
      <Audio src={staticFile("audio/mb1.mp3")} volume={safeVoVol} />

      {/* Atmospheric documentary underscore (CC0 Curious Ambience) */}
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

      {/* Layered Documentary Sound Design: Ambience + Transitions + Foley + Engineering + Impacts */}
      {safeSfxVol > 0 && (
        <>
          {/* === SCENE 1: Mist Intro (0 - 78f) === */}
          <Sequence from={0} durationInFrames={80}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.ambience.windValley)}
              volume={(f) =>
                safeSfxVol *
                0.2 *
                interpolate(f, [0, 20, 60, 80], [0, 1, 1, 0], {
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
          <Sequence from={8} durationInFrames={20}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.glassConfirm)}
              volume={safeSfxVol * 0.55}
            />
          </Sequence>

          {/* === SCENE 2: 343m vs Eiffel Tower (64 - 276f) === */}
          <Sequence from={62} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshFast)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={72} durationInFrames={36}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.paperSlide)}
              volume={safeSfxVol * 0.45}
            />
          </Sequence>
          <Sequence from={92} durationInFrames={42}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.counterTyping)}
              volume={safeSfxVol * 0.45}
            />
          </Sequence>
          <Sequence from={162} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.engineering.steelLock)}
              volume={safeSfxVol * 0.45}
            />
          </Sequence>
          <Sequence from={194} durationInFrames={24}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.laserTick)}
              volume={safeSfxVol * 0.85}
            />
          </Sequence>
          <Sequence from={198} durationInFrames={36}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.impacts.dataReveal)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>

          {/* === SCENE 3: France Route Map & Millau Valley Bottleneck (262 - 692f) === */}
          <Sequence from={260} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshSwipe)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={276} durationInFrames={34}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.pencilDraw)}
              volume={safeSfxVol * 0.55}
            />
          </Sequence>
          <Sequence from={352} durationInFrames={14}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.mapPinDrop)}
              volume={safeSfxVol * 0.85}
            />
          </Sequence>
          <Sequence from={404} durationInFrames={40}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshDeep)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={415} durationInFrames={260}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.ambience.cityTrafficDistant)}
              volume={(f) =>
                safeSfxVol *
                0.24 *
                interpolate(f, [0, 30, 220, 260], [0, 1, 1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              }
            />
          </Sequence>
          <Sequence from={592} durationInFrames={24}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.impacts.dramaticHit)}
              volume={safeSfxVol * 0.45}
            />
          </Sequence>
          <Sequence from={600} durationInFrames={12}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.digitalTick)}
              volume={safeSfxVol * 0.7}
            />
          </Sequence>

          {/* === SCENE 4: Aerial Viaduct Reveal (678 - 794f) === */}
          <Sequence from={644} durationInFrames={38}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.riserShort)}
              volume={safeSfxVol * 0.45}
            />
          </Sequence>
          <Sequence from={678} durationInFrames={42}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.impacts.bassHitCinematic)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={679} durationInFrames={14}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.shutter)}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>

          {/* === SCENE 5: 7 Piers, Steel Deck, 7 Pylons, Cables (780 - 1118f) === */}
          <Sequence from={778} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshFast)}
              volume={safeSfxVol * 0.6}
            />
          </Sequence>
          <Sequence from={780} durationInFrames={320}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.ambience.riverFlow)}
              volume={(f) =>
                safeSfxVol *
                0.15 *
                interpolate(f, [0, 30, 280, 320], [0, 1, 1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              }
            />
          </Sequence>
          <Sequence from={790} durationInFrames={32}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.popSeq)}
              volume={safeSfxVol * 0.75}
            />
          </Sequence>
          <Sequence from={862} durationInFrames={20}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.cardSlideUp)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={888} durationInFrames={22}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.engineering.steelLock)}
              volume={safeSfxVol * 0.5}
            />
          </Sequence>
          <Sequence from={936} durationInFrames={22}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.engineering.metalClank)}
              volume={safeSfxVol * 0.5}
            />
          </Sequence>
          <Sequence from={996} durationInFrames={28}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.keycapBurst)}
              volume={safeSfxVol * 0.7}
            />
          </Sequence>
          <Sequence from={1030} durationInFrames={16}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.engineering.mechanicalSwitch)}
              volume={safeSfxVol * 0.6}
            />
          </Sequence>

          {/* === SCENE 6: Cable-Stayed Force Diagram (1104 - 1218f) === */}
          <Sequence from={1102} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshSwipe)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={1112} durationInFrames={42}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.engineering.electricPulse)}
              volume={(f) =>
                safeSfxVol *
                0.32 *
                interpolate(f, [0, 10, 30, 42], [0, 1, 1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              }
            />
          </Sequence>
          <Sequence from={1114} durationInFrames={12}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.popIn)}
              volume={safeSfxVol * 0.75}
            />
          </Sequence>
          <Sequence from={1128} durationInFrames={12}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.uiClick)}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>
          <Sequence from={1142} durationInFrames={12}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.mapPinDrop)}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>

          {/* === SCENE 7: Panoramic Finale 2,460m & 343m (1204 - 1500f) === */}
          <Sequence from={1202} durationInFrames={38}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshDeep)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={1205} durationInFrames={14}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.shutter)}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>
          <Sequence from={1224} durationInFrames={32}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.markerSwipe)}
              volume={safeSfxVol * 0.55}
            />
          </Sequence>
          <Sequence from={1310} durationInFrames={22}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.impacts.bassHitSoft)}
              volume={safeSfxVol * 0.6}
            />
          </Sequence>
          <Sequence from={1312} durationInFrames={20}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.glassConfirm)}
              volume={safeSfxVol * 0.75}
            />
          </Sequence>
          <Sequence from={1409} durationInFrames={26}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.softBell)}
              volume={safeSfxVol * 0.65}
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
