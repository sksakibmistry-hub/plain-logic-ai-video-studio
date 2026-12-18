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
import { AKASHI_CAPTIONS, AKASHI_SCENES } from "./akashi/akashiTimeline";
import {
  AkashiIntroScene,
  KobeAwajiMapScene,
  SpanAndTotalLengthScene,
} from "./akashi/IntroMapAndSpanScenes";
import {
  AkashiSuspensionScene,
  FlexibleEngineeringScene,
  IlluminatedNightFinaleScene,
} from "./akashi/EngineeringAndNightScenes";

export type AkashiKaikyoBridgeProps = {
  title?: string;
  voiceoverVolume?: number;
  backgroundMusicVolume?: number;
  sfxVolume?: number;
  showSubtitles?: boolean;
};

export const AkashiKaikyoBridge: React.FC<AkashiKaikyoBridgeProps> = ({
  title = "Akashi Kaikyō Bridge",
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

  const activeCue = AKASHI_CAPTIONS.find(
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
      <Audio src={staticFile("audio/mb4.mp3")} volume={safeVoVol} />

      {/* Warm documentary underscore */}
      {safeBgVol > 0 && (
        <Audio
          src={staticFile(STUDIO_SFX_PACK.music.morningPianoAmbient)}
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
          {/* Scene 1: Sakura Intro */}
          <Sequence from={0} durationInFrames={76}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.ambience.windValley)}
              volume={(f) =>
                safeSfxVol *
                0.18 *
                interpolate(f, [0, 18, 56, 76], [0, 1, 1, 0], {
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

          {/* Scene 2: Kobe (Honshu) <-> Awaji Island Map */}
          <Sequence from={62} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshFast)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={88} durationInFrames={34}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.pencilDraw)}
              volume={safeSfxVol * 0.5}
            />
          </Sequence>
          <Sequence from={149} durationInFrames={14}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.mapPinDrop)}
              volume={safeSfxVol * 0.85}
            />
          </Sequence>

          {/* Scene 3: 1,991 m Central Span & 3,911 m Total */}
          <Sequence from={218} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshSwipe)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={248} durationInFrames={42}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.counterTyping)}
              volume={safeSfxVol * 0.45}
            />
          </Sequence>
          <Sequence from={340} durationInFrames={36}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.impacts.dataReveal)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={420} durationInFrames={32}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.markerSwipe)}
              volume={safeSfxVol * 0.55}
            />
          </Sequence>
          <Sequence from={528} durationInFrames={20}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.glassConfirm)}
              volume={safeSfxVol * 0.72}
            />
          </Sequence>

          {/* Scene 4: Earthquakes, Wind & Flexible Design */}
          <Sequence from={570} durationInFrames={38}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshDeep)}
              volume={safeSfxVol * 0.65}
            />
          </Sequence>
          <Sequence from={648} durationInFrames={38}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.impacts.bassHitCinematic)}
              volume={safeSfxVol * 0.6}
            />
          </Sequence>
          <Sequence from={662} durationInFrames={12}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.popIn)}
              volume={safeSfxVol * 0.75}
            />
          </Sequence>
          <Sequence from={727} durationInFrames={12}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.uiClick)}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>
          <Sequence from={807} durationInFrames={22}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.engineering.steelLock)}
              volume={safeSfxVol * 0.5}
            />
          </Sequence>

          {/* Scene 5: Sunset Suspension Photo + Cables */}
          <Sequence from={940} durationInFrames={18}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.whooshFast)}
              volume={safeSfxVol * 0.6}
            />
          </Sequence>
          <Sequence from={946} durationInFrames={14}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.shutter)}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>
          <Sequence from={960} durationInFrames={12}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.popIn)}
              volume={safeSfxVol * 0.75}
            />
          </Sequence>
          <Sequence from={990} durationInFrames={12}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.laserTick)}
              volume={safeSfxVol * 0.8}
            />
          </Sequence>

          {/* Scene 6: Illuminated Night Finale */}
          <Sequence from={1065} durationInFrames={36}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.transitions.riserShort)}
              volume={safeSfxVol * 0.45}
            />
          </Sequence>
          <Sequence from={1100} durationInFrames={14}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.uiMicro.shutter)}
              volume={safeSfxVol * 0.85}
            />
          </Sequence>
          <Sequence from={1215} durationInFrames={26}>
            <Audio
              src={staticFile(STUDIO_SFX_PACK.foley.softBell)}
              volume={safeSfxVol * 0.7}
            />
          </Sequence>
        </>
      )}

      {/* Scenes */}
      <Sequence
        from={AKASHI_SCENES.intro.from}
        durationInFrames={AKASHI_SCENES.intro.duration}
      >
        <AkashiIntroScene title={title} duration={AKASHI_SCENES.intro.duration} />
      </Sequence>

      <Sequence
        from={AKASHI_SCENES.japanMap.from}
        durationInFrames={AKASHI_SCENES.japanMap.duration}
      >
        <KobeAwajiMapScene duration={AKASHI_SCENES.japanMap.duration} />
      </Sequence>

      <Sequence
        from={AKASHI_SCENES.spanAndLength.from}
        durationInFrames={AKASHI_SCENES.spanAndLength.duration}
      >
        <SpanAndTotalLengthScene
          duration={AKASHI_SCENES.spanAndLength.duration}
        />
      </Sequence>

      <Sequence
        from={AKASHI_SCENES.flexibility.from}
        durationInFrames={AKASHI_SCENES.flexibility.duration}
      >
        <FlexibleEngineeringScene
          duration={AKASHI_SCENES.flexibility.duration}
        />
      </Sequence>

      <Sequence
        from={AKASHI_SCENES.suspension.from}
        durationInFrames={AKASHI_SCENES.suspension.duration}
      >
        <AkashiSuspensionScene duration={AKASHI_SCENES.suspension.duration} />
      </Sequence>

      <Sequence
        from={AKASHI_SCENES.nightFinale.from}
        durationInFrames={AKASHI_SCENES.nightFinale.duration}
      >
        <IlluminatedNightFinaleScene
          duration={AKASHI_SCENES.nightFinale.duration}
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
