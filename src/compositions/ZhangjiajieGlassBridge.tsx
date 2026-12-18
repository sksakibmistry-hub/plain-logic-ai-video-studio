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
import { ZJJ_CAPTIONS, ZJJ_SCENES } from "./zjj/zjjTimeline";
import {
  CanyonDrop300Scene,
  GlassDeckAttractionScene,
  ZjjIntroScene,
} from "./zjj/IntroDropAndGlassScenes";
import {
  Span430Scene,
  ZjjFinaleScene,
  ZjjSuspensionScene,
} from "./zjj/SpanAndFinaleScenes";

export type ZhangjiajieGlassBridgeProps = {
  title?: string;
  voiceoverVolume?: number;
  backgroundMusicVolume?: number;
  sfxVolume?: number;
  showSubtitles?: boolean;
};

export const ZhangjiajieGlassBridge: React.FC<ZhangjiajieGlassBridgeProps> = ({
  title = "Zhangjiajie Grand Canyon Glass Bridge",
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

  const activeCue = ZJJ_CAPTIONS.find(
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
      <Audio src={staticFile("audio/mb5.mp3")} volume={safeVoVol} />

      {/* Documentary underscore */}
      {safeBgVol > 0 && (
        <Audio
          src={staticFile(STUDIO_SFX_PACK.music.mellowDocumentary)}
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
          {/* Scene 1: Intro */}
          <Sequence from={0} durationInFrames={110}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.ambience.windValley)}
              volume={(f) =>
                safeSfxVol *
                0.2 *
                interpolate(f, [0, 20, 80, 110], [0, 1, 1, 0], {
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

          {/* Scene 2: 300m Drop + Glass POV */}
          <Sequence from={96} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshFast)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={120} durationInFrames={42}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.counterTyping)}
              volume={safeSfxVol * 0.45}
            />
          </Sequence>
          <Sequence from={235} durationInFrames={36}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.impacts.dataReveal)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>

          {/* Scene 3: Aerial Gorge + Glass Deck Cutaway */}
          <Sequence from={402} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshSwipe)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={412} durationInFrames={14}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.shutter)}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>
          <Sequence from={495} durationInFrames={20}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.glassConfirm)}
              volume={safeSfxVol * 0.75}
            />
          </Sequence>
          <Sequence from={555} durationInFrames={12}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.popIn)}
              volume={safeSfxVol * 0.75}
            />
          </Sequence>

          {/* Scene 4: 430m Canyon Span */}
          <Sequence from={722} durationInFrames={38}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshDeep)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={755} durationInFrames={32}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.markerSwipe)}
              volume={safeSfxVol * 0.55}
            />
          </Sequence>
          <Sequence from={870} durationInFrames={22}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.impacts.bassHitSoft)}
              volume={safeSfxVol * 0.6}
            />
          </Sequence>

          {/* Scene 5: Suspension Cables */}
          <Sequence from={962} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshFast)}
              volume={safeSfxVol * 0.6}
            />
          </Sequence>
          <Sequence from={980} durationInFrames={22}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.engineering.steelLock)}
              volume={safeSfxVol * 0.5}
            />
          </Sequence>
          <Sequence from={1006} durationInFrames={12}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.uiClick)}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>

          {/* Scene 6: Finale */}
          <Sequence from={1142} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshSwipe)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={1175} durationInFrames={26}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.softBell)}
              volume={safeSfxVol * 0.7}
            />
          </Sequence>
        </>
      )}

      {/* Scenes */}
      <Sequence
        from={ZJJ_SCENES.intro.from}
        durationInFrames={ZJJ_SCENES.intro.duration}
      >
        <ZjjIntroScene title={title} duration={ZJJ_SCENES.intro.duration} />
      </Sequence>

      <Sequence
        from={ZJJ_SCENES.canyonDrop.from}
        durationInFrames={ZJJ_SCENES.canyonDrop.duration}
      >
        <CanyonDrop300Scene duration={ZJJ_SCENES.canyonDrop.duration} />
      </Sequence>

      <Sequence
        from={ZJJ_SCENES.glassDeck.from}
        durationInFrames={ZJJ_SCENES.glassDeck.duration}
      >
        <GlassDeckAttractionScene duration={ZJJ_SCENES.glassDeck.duration} />
      </Sequence>

      <Sequence
        from={ZJJ_SCENES.span430.from}
        durationInFrames={ZJJ_SCENES.span430.duration}
      >
        <Span430Scene duration={ZJJ_SCENES.span430.duration} />
      </Sequence>

      <Sequence
        from={ZJJ_SCENES.suspension.from}
        durationInFrames={ZJJ_SCENES.suspension.duration}
      >
        <ZjjSuspensionScene duration={ZJJ_SCENES.suspension.duration} />
      </Sequence>

      <Sequence
        from={ZJJ_SCENES.finale.from}
        durationInFrames={ZJJ_SCENES.finale.duration}
      >
        <ZjjFinaleScene duration={ZJJ_SCENES.finale.duration} />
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
