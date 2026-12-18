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
import { FORTH_CAPTIONS, FORTH_SCENES } from "./forth/forthTimeline";
import {
  FirthMapAndAgeScene,
  ForthIntroScene,
} from "./forth/IntroAndMapScenes";
import {
  CantileverTrussScene,
  ScaleAndHeritageScene,
  YoutubeOutroScene,
} from "./forth/CantileverScaleAndOutroScenes";

export type ForthBridgeProps = {
  title?: string;
  voiceoverVolume?: number;
  backgroundMusicVolume?: number;
  sfxVolume?: number;
  showSubtitles?: boolean;
};

export const ForthBridge: React.FC<ForthBridgeProps> = ({
  title = "Forth Bridge, Scotland",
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

  const activeCue = FORTH_CAPTIONS.find(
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
      <Audio src={staticFile("audio/mb7.mp3")} volume={safeVoVol} />

      {/* Documentary underscore */}
      {safeBgVol > 0 && (
        <Audio
          src={staticFile(STUDIO_SFX_PACK.music.mellowDocumentary)}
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

      {/* Synced CC0 SFX & Ambience */}
      {safeSfxVol > 0 && (
        <>
          {/* Scene 1: Sunset Intro */}
          <Sequence from={0} durationInFrames={240}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.ambience.windValley)}
              volume={(f) =>
                safeSfxVol *
                0.18 *
                interpolate(f, [0, 20, 200, 240], [0, 1, 1, 0], {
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

          {/* Scene 2: Firth of Forth Railway Map & 1890->2026 Timeline */}
          <Sequence from={236} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshFast)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={260} durationInFrames={34}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.pencilDraw)}
              volume={safeSfxVol * 0.52}
            />
          </Sequence>
          <Sequence from={448} durationInFrames={42}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.counterTyping)}
              volume={safeSfxVol * 0.45}
            />
          </Sequence>
          <Sequence from={540} durationInFrames={36}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.impacts.dataReveal)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>

          {/* Scene 3: Cantilever Truss Construction & Passing Train */}
          <Sequence from={632} durationInFrames={38}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshDeep)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={665} durationInFrames={22}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.engineering.steelLock)}
              volume={safeSfxVol * 0.52}
            />
          </Sequence>
          <Sequence from={765} durationInFrames={22}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.engineering.metalClank)}
              volume={safeSfxVol * 0.52}
            />
          </Sequence>
          <Sequence from={784} durationInFrames={12}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.popIn)}
              volume={safeSfxVol * 0.75}
            />
          </Sequence>
          <Sequence from={839} durationInFrames={12}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.uiClick)}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>

          {/* Scene 4: 50,000t Steel, 6.5M Rivets, 2,467m, UNESCO */}
          <Sequence from={1076} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshSwipe)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={1120} durationInFrames={22}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.engineering.steelLock)}
              volume={safeSfxVol * 0.48}
            />
          </Sequence>
          <Sequence from={1218} durationInFrames={30}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.keycapBurst)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={1330} durationInFrames={32}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.markerSwipe)}
              volume={safeSfxVol * 0.55}
            />
          </Sequence>
          <Sequence from={1588} durationInFrames={20}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.glassConfirm)}
              volume={safeSfxVol * 0.75}
            />
          </Sequence>

          {/* Scene 5: YouTube Like/Subscribe & Next Video Outro */}
          <Sequence from={1726} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshFast)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={1746} durationInFrames={12}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.popIn)}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>
          <Sequence from={1843} durationInFrames={26}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.softBell)}
              volume={safeSfxVol * 0.72}
            />
          </Sequence>
        </>
      )}

      {/* Scenes */}
      <Sequence
        from={FORTH_SCENES.intro.from}
        durationInFrames={FORTH_SCENES.intro.duration}
      >
        <ForthIntroScene title={title} duration={FORTH_SCENES.intro.duration} />
      </Sequence>

      <Sequence
        from={FORTH_SCENES.firthMapAndAge.from}
        durationInFrames={FORTH_SCENES.firthMapAndAge.duration}
      >
        <FirthMapAndAgeScene duration={FORTH_SCENES.firthMapAndAge.duration} />
      </Sequence>

      <Sequence
        from={FORTH_SCENES.cantileverTruss.from}
        durationInFrames={FORTH_SCENES.cantileverTruss.duration}
      >
        <CantileverTrussScene
          duration={FORTH_SCENES.cantileverTruss.duration}
        />
      </Sequence>

      <Sequence
        from={FORTH_SCENES.scaleAndHeritage.from}
        durationInFrames={FORTH_SCENES.scaleAndHeritage.duration}
      >
        <ScaleAndHeritageScene
          duration={FORTH_SCENES.scaleAndHeritage.duration}
        />
      </Sequence>

      <Sequence
        from={FORTH_SCENES.youtubeOutro.from}
        durationInFrames={FORTH_SCENES.youtubeOutro.duration}
      >
        <YoutubeOutroScene duration={FORTH_SCENES.youtubeOutro.duration} />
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
