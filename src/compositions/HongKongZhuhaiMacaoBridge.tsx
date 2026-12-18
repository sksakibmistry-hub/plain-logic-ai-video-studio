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
import { HZMB_CAPTIONS, HZMB_SCENES } from "./hzmb/hzmbTimeline";
import {
  HzmbIntroScene,
  TransportSystemScene,
} from "./hzmb/IntroAndSystemScenes";
import { PearlRiverDeltaMapScene } from "./hzmb/MapScene";
import {
  CombinedEngineeringFinaleScene,
  UnderwaterTunnelScene,
} from "./hzmb/TunnelAndFinaleScenes";

export type HongKongZhuhaiMacaoBridgeProps = {
  title?: string;
  voiceoverVolume?: number;
  backgroundMusicVolume?: number;
  sfxVolume?: number;
  showSubtitles?: boolean;
};

export const HongKongZhuhaiMacaoBridge: React.FC<
  HongKongZhuhaiMacaoBridgeProps
> = ({
  title = "Hong Kong–Zhuhai–Macao Bridge",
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

  const activeCue = HZMB_CAPTIONS.find(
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
      <Audio src={staticFile("audio/mb3.mp3")} volume={safeVoVol} />

      {/* Documentary underscore */}
      {safeBgVol > 0 && (
        <Audio
          src={staticFile(STUDIO_SFX_PACK.music.curiousAmbience)}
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
          {/* Scene 1: Sunset intro */}
          <Sequence from={0} durationInFrames={96}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.ambience.windValley)}
              volume={(f) =>
                safeSfxVol *
                0.18 *
                interpolate(f, [0, 20, 72, 96], [0, 1, 1, 0], {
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

          {/* Scene 2: Aerial video + 3-part system */}
          <Sequence from={82} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshFast)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={176} durationInFrames={12}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.popIn)}
              volume={safeSfxVol * 0.75}
            />
          </Sequence>
          <Sequence from={220} durationInFrames={12}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.uiClick)}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>
          <Sequence from={262} durationInFrames={14}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.glassConfirm)}
              volume={safeSfxVol * 0.7}
            />
          </Sequence>

          {/* Scene 3: Pearl River Delta Map + 55,000m */}
          <Sequence from={324} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshSwipe)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={340} durationInFrames={34}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.pencilDraw)}
              volume={safeSfxVol * 0.55}
            />
          </Sequence>
          <Sequence from={405} durationInFrames={14}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.mapPinDrop)}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>
          <Sequence from={448} durationInFrames={42}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.counterTyping)}
              volume={safeSfxVol * 0.45}
            />
          </Sequence>
          <Sequence from={495} durationInFrames={36}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.impacts.dataReveal)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>

          {/* Scene 4: Artificial Island + -46m Underwater Tunnel */}
          <Sequence from={574} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshFast)}
              volume={safeSfxVol * 0.6}
            />
          </Sequence>
          <Sequence from={580} durationInFrames={14}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.shutter)}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>
          <Sequence from={650} durationInFrames={36}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.riserShort)}
              volume={safeSfxVol * 0.45}
            />
          </Sequence>
          <Sequence from={686} durationInFrames={38}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshDeep)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={690} durationInFrames={390}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.ambience.riverFlow)}
              volume={(f) =>
                safeSfxVol *
                0.14 *
                interpolate(f, [0, 30, 350, 390], [0, 1, 1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                })
              }
            />
          </Sequence>
          <Sequence from={724} durationInFrames={14}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.popIn)}
              volume={safeSfxVol * 0.75}
            />
          </Sequence>
          <Sequence from={794} durationInFrames={22}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.engineering.steelLock)}
              volume={safeSfxVol * 0.48}
            />
          </Sequence>
          <Sequence from={900} durationInFrames={22}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.laserTick)}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>
          <Sequence from={945} durationInFrames={32}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.impacts.bassHitCinematic)}
              volume={safeSfxVol * 0.6}
            />
          </Sequence>

          {/* Scene 5: Finale */}
          <Sequence from={1082} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshSwipe)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={1098} durationInFrames={22}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.impacts.bassHitSoft)}
              volume={safeSfxVol * 0.55}
            />
          </Sequence>
          <Sequence from={1225} durationInFrames={26}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.softBell)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
        </>
      )}

      {/* Scenes */}
      <Sequence
        from={HZMB_SCENES.intro.from}
        durationInFrames={HZMB_SCENES.intro.duration}
      >
        <HzmbIntroScene title={title} duration={HZMB_SCENES.intro.duration} />
      </Sequence>

      <Sequence
        from={HZMB_SCENES.system.from}
        durationInFrames={HZMB_SCENES.system.duration}
      >
        <TransportSystemScene duration={HZMB_SCENES.system.duration} />
      </Sequence>

      <Sequence
        from={HZMB_SCENES.deltaMap.from}
        durationInFrames={HZMB_SCENES.deltaMap.duration}
      >
        <PearlRiverDeltaMapScene duration={HZMB_SCENES.deltaMap.duration} />
      </Sequence>

      <Sequence
        from={HZMB_SCENES.underwaterTunnel.from}
        durationInFrames={HZMB_SCENES.underwaterTunnel.duration}
      >
        <UnderwaterTunnelScene
          duration={HZMB_SCENES.underwaterTunnel.duration}
        />
      </Sequence>

      <Sequence
        from={HZMB_SCENES.finale.from}
        durationInFrames={HZMB_SCENES.finale.duration}
      >
        <CombinedEngineeringFinaleScene
          duration={HZMB_SCENES.finale.duration}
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
