import React from "react";
import { Composition } from "remotion";
import { BridgeTest } from "./compositions/BridgeTest";
import { BridgeTestV2 } from "./compositions/BridgeTestV2";
import {
  MediaStudio,
  calculateMediaStudioMetadata,
} from "./compositions/MediaStudio";
import { MillauViaduct } from "./compositions/MillauViaduct";
import { MillauViaductV2 } from "./compositions/MillauViaductV2";
import { CanakkaleBridge } from "./compositions/CanakkaleBridge";
import { HongKongZhuhaiMacaoBridge } from "./compositions/HongKongZhuhaiMacaoBridge";
import { AkashiKaikyoBridge } from "./compositions/AkashiKaikyoBridge";
import { ZhangjiajieGlassBridge } from "./compositions/ZhangjiajieGlassBridge";
import { LangkawiSkyBridge } from "./compositions/LangkawiSkyBridge";
import { ForthBridge } from "./compositions/ForthBridge";
import { GoldenGateShort } from "./compositions/GoldenGateShort";
import {
  ThreeGorgesDam,
  calculateThreeGorgesMetadata,
} from "./compositions/ThreeGorgesDam";
import { DEFAULT_THREE_GORGES_SCENES } from "./components/threeGorges/threeGorgesConfig";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BridgeTest"
        component={BridgeTest}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: "Plain Logic AI Video Studio",
          subtitle: "1920×1080 • 30 FPS • Reusable Remotion Engine",
        }}
      />
      <Composition
        id="BridgeTestV2"
        component={BridgeTestV2}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: "Anatomy of a Suspension Bridge",
          subtitle: "Plain Logic AI Video Studio • Documentary Motion Test",
          showLabels: true,
        }}
      />
      <Composition
        id="MediaStudio"
        component={MediaStudio}
        durationInFrames={240}
        fps={30}
        width={1920}
        height={1080}
        calculateMetadata={calculateMediaStudioMetadata}
        defaultProps={{
          backgroundMusic: {
            src: "audio/sample-bg-music.mp3",
            volume: 0.22,
            loop: true,
            fadeInSeconds: 1,
            fadeOutSeconds: 1.5,
          },
          voiceover: {
            src: "audio/sample-voiceover.mp3",
            volume: 0.9,
            startAtSeconds: 0.2,
          },
          scenes: [
            {
              id: "intro-image",
              durationInSeconds: 3.5,
              media: {
                type: "image",
                src: "images/sample-studio-card.png",
                fit: "cover",
                scale: 1,
                positionX: 50,
                positionY: 50,
                motion: "kenBurns",
              },
              kicker: "Plain Logic AI Video Studio",
              title: "Reusable Media Engine",
              subtitle: "Local Images, Video Clips, Voiceover & Music",
              animatedText: [
                "Supports PNG, JPG, WebP, MP4, WebM & Audio",
                "Independent music & voiceover volume controls",
              ],
              textPlacement: "bottomLeft",
              theme: "dark",
              transition: "fade",
              transitionDurationSeconds: 0.5,
            },
            {
              id: "motion-video",
              durationInSeconds: 3.5,
              media: {
                type: "video",
                src: "videos/sample-motion-clip.mp4",
                fit: "cover",
                scale: 1.02,
                positionX: 50,
                positionY: 50,
                motion: "panRight",
                startFromSeconds: 0,
                videoVolume: 0,
              },
              kicker: "Scene 02 • Local MP4 Clip",
              title: "Smooth Transitions & Panning",
              subtitle: "Configurable scene durations and media framing",
              textPlacement: "center",
              theme: "dark",
              transition: "crossfade",
              transitionDurationSeconds: 0.6,
            },
            {
              id: "closing-card",
              durationInSeconds: 2.5,
              media: {
                type: "image",
                src: "images/sample-studio-card.png",
                fit: "cover",
                scale: 1.05,
                positionX: 50,
                positionY: 40,
                motion: "zoomOut",
              },
              kicker: "Cloud Ready",
              title: "Rendered Automatically via GitHub Actions",
              textPlacement: "bottomLeft",
              theme: "dark",
              transition: "fade",
              transitionDurationSeconds: 0.5,
            },
          ],
        }}
      />
      <Composition
        id="MillauViaduct"
        component={MillauViaduct}
        durationInFrames={1500}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: "Millau Viaduct, France",
          voiceoverVolume: 1.0,
          backgroundMusicVolume: 0.1,
          showSubtitles: true,
        }}
      />
      <Composition
        id="MillauViaductV2"
        component={MillauViaductV2}
        durationInFrames={1500}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: "Millau Viaduct, France",
          voiceoverVolume: 1.0,
          backgroundMusicVolume: 0.09,
          sfxVolume: 0.34,
          showSubtitles: true,
        }}
      />
      <Composition
        id="CanakkaleBridge"
        component={CanakkaleBridge}
        durationInFrames={1950}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: "1915 Çanakkale Bridge",
          voiceoverVolume: 1.0,
          backgroundMusicVolume: 0.09,
          sfxVolume: 0.34,
          showSubtitles: true,
        }}
      />
      <Composition
        id="HongKongZhuhaiMacaoBridge"
        component={HongKongZhuhaiMacaoBridge}
        durationInFrames={1365}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: "Hong Kong–Zhuhai–Macao Bridge",
          voiceoverVolume: 1.0,
          backgroundMusicVolume: 0.09,
          sfxVolume: 0.34,
          showSubtitles: true,
        }}
      />
      <Composition
        id="AkashiKaikyoBridge"
        component={AkashiKaikyoBridge}
        durationInFrames={1450}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: "Akashi Kaikyō Bridge",
          voiceoverVolume: 1.0,
          backgroundMusicVolume: 0.09,
          sfxVolume: 0.34,
          showSubtitles: true,
        }}
      />
      <Composition
        id="ZhangjiajieGlassBridge"
        component={ZhangjiajieGlassBridge}
        durationInFrames={1365}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: "Zhangjiajie Grand Canyon Glass Bridge",
          voiceoverVolume: 1.0,
          backgroundMusicVolume: 0.09,
          sfxVolume: 0.34,
          showSubtitles: true,
        }}
      />
      <Composition
        id="LangkawiSkyBridge"
        component={LangkawiSkyBridge}
        durationInFrames={1275}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: "Langkawi Sky Bridge",
          voiceoverVolume: 1.0,
          backgroundMusicVolume: 0.09,
          sfxVolume: 0.34,
          showSubtitles: true,
        }}
      />
      <Composition
        id="ForthBridge"
        component={ForthBridge}
        durationInFrames={2025}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: "Forth Bridge, Scotland",
          voiceoverVolume: 1.0,
          backgroundMusicVolume: 0.09,
          sfxVolume: 0.34,
          showSubtitles: true,
        }}
      />
      <Composition
        id="GoldenGateShort"
        component={GoldenGateShort}
        durationInFrames={1800}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          title: "The Golden Gate Bridge",
          voiceoverVolume: 1.0,
          backgroundMusicVolume: 0.08,
          showCaptions: true,
        }}
      />
      <Composition
        id="ThreeGorgesDam"
        component={ThreeGorgesDam}
        durationInFrames={2445}
        fps={30}
        width={1080}
        height={1920}
        calculateMetadata={calculateThreeGorgesMetadata}
        defaultProps={{
          scenes: DEFAULT_THREE_GORGES_SCENES,
          voiceoverVolume: 1.0,
          backgroundMusicVolume: 0.11,
          sfxVolume: 0.16,
          showCaptions: true,
        }}
      />
    </>
  );
};
