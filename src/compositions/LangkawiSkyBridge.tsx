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
  LANGKAWI_CAPTIONS,
  LANGKAWI_SCENES,
} from "./langkawi/langkawiTimeline";
import {
  LangkawiIntroCurveScene,
  RainforestPanoramaScene,
} from "./langkawi/IntroAndPanoramaScenes";
import {
  GlassPanelsWalkwayScene,
  InclinedPylonScene,
  LangkawiFinaleScene,
} from "./langkawi/PylonGlassAndFinaleScenes";

export type LangkawiSkyBridgeProps = {
  title?: string;
  voiceoverVolume?: number;
  backgroundMusicVolume?: number;
  sfxVolume?: number;
  showSubtitles?: boolean;
};

export const LangkawiSkyBridge: React.FC<LangkawiSkyBridgeProps> = ({
  title = "Langkawi Sky Bridge",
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

  const activeCue = LANGKAWI_CAPTIONS.find(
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
      <Audio src={staticFile("audio/mb6.mp3")} volume={safeVoVol} />

      {/* Warm documentary underscore */}
      {safeBgVol > 0 && (
        <Audio
          src={staticFile(STUDIO_SFX_PACK.music.morningPianoAmbient)}
          loop
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 34], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const fadeOut = interpolate(
              f,
              [durationInFrames - 56, durationInFrames],
              [1, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            return safeBgVol * fadeIn * fadeOut;
          }}
        />
      )}

      {/* Synced CC0 SFX & Ambience */}
      {safeSfxVol > 0 && (
        <>
          {/* Scene 1: Curved Bridge Intro */}
          <Sequence from={0} durationInFrames={250}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.ambience.windValley)}
              volume={(f) =>
                safeSfxVol *
                0.18 *
                interpolate(f, [0, 22, 210, 250], [0, 1, 1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              }
            />
          </Sequence>
          <Sequence from={4} durationInFrames={22}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.impacts.bassHitSoft)}
              volume={safeSfxVol * 0.52}
            />
          </Sequence>
          <Sequence from={10} durationInFrames={14}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.shutter)}
              volume={safeSfxVol * 0.75}
            />
          </Sequence>
          <Sequence from={84} durationInFrames={32}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.markerSwipe)}
              volume={safeSfxVol * 0.55}
            />
          </Sequence>

          {/* Scene 2: Rainforest, Mountains & Sea Panorama */}
          <Sequence from={240} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshFast)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={264} durationInFrames={12}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.popIn)}
              volume={safeSfxVol * 0.75}
            />
          </Sequence>
          <Sequence from={296} durationInFrames={12}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.uiClick)}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>
          <Sequence from={328} durationInFrames={14}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.glassConfirm)}
              volume={safeSfxVol * 0.7}
            />
          </Sequence>

          {/* Scene 3: Inclined Pylon & Suspension Cables */}
          <Sequence from={424} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshSwipe)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={478} durationInFrames={24}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.impacts.dramaticHit)}
              volume={safeSfxVol * 0.45}
            />
          </Sequence>
          <Sequence from={542} durationInFrames={22}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.engineering.steelLock)}
              volume={safeSfxVol * 0.55}
            />
          </Sequence>
          <Sequence from={596} durationInFrames={30}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.keycapBurst)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={662} durationInFrames={14}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.mapPinDrop)}
              volume={safeSfxVol * 0.78}
            />
          </Sequence>

          {/* Scene 4: Transparent Glass Panels */}
          <Sequence from={826} durationInFrames={38}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshDeep)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={862} durationInFrames={20}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.glassConfirm)}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>
          <Sequence from={888} durationInFrames={12}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.laserTick)}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>

          {/* Scene 5: Finale */}
          <Sequence from={1070} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshSwipe)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={1110} durationInFrames={26}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.softBell)}
              volume={safeSfxVol * 0.7}
            />
          </Sequence>
        </>
      )}

      {/* Scenes */}
      <Sequence
        from={LANGKAWI_SCENES.introCurve.from}
        durationInFrames={LANGKAWI_SCENES.introCurve.duration}
      >
        <LangkawiIntroCurveScene
          title={title}
          duration={LANGKAWI_SCENES.introCurve.duration}
        />
      </Sequence>

      <Sequence
        from={LANGKAWI_SCENES.panorama.from}
        durationInFrames={LANGKAWI_SCENES.panorama.duration}
      >
        <RainforestPanoramaScene
          duration={LANGKAWI_SCENES.panorama.duration}
        />
      </Sequence>

      <Sequence
        from={LANGKAWI_SCENES.inclinedPylon.from}
        durationInFrames={LANGKAWI_SCENES.inclinedPylon.duration}
      >
        <InclinedPylonScene duration={LANGKAWI_SCENES.inclinedPylon.duration} />
      </Sequence>

      <Sequence
        from={LANGKAWI_SCENES.glassPanels.from}
        durationInFrames={LANGKAWI_SCENES.glassPanels.duration}
      >
        <GlassPanelsWalkwayScene
          duration={LANGKAWI_SCENES.glassPanels.duration}
        />
      </Sequence>

      <Sequence
        from={LANGKAWI_SCENES.finale.from}
        durationInFrames={LANGKAWI_SCENES.finale.duration}
      >
        <LangkawiFinaleScene duration={LANGKAWI_SCENES.finale.duration} />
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
