import React, { useLayoutEffect, useRef } from "react";
import {
  AbsoluteFill,
  Audio,
  CalculateMetadataFunction,
  Easing,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { clampVolume } from "../components/mediaValidation";
import {
  ThreeGorgesWorld,
  ProjectedMarkers,
} from "../components/threeGorges/ThreeGorgesWorld";
import {
  DEFAULT_THREE_GORGES_SCENES,
  THREE_GORGES_CAPTIONS,
  ThreeGorgesSceneConfig,
  resolveActiveScene,
} from "../components/threeGorges/threeGorgesConfig";

export type ThreeGorgesDamProps = {
  scenes?: ThreeGorgesSceneConfig[];
  voiceoverVolume?: number;
  backgroundMusicVolume?: number;
  sfxVolume?: number;
  showCaptions?: boolean;
};

export const calculateThreeGorgesMetadata: CalculateMetadataFunction<
  ThreeGorgesDamProps
> = ({ props }) => {
  const fps = 30;
  const scenes =
    Array.isArray(props.scenes) && props.scenes.length > 0
      ? props.scenes
      : DEFAULT_THREE_GORGES_SCENES;
  const maxEndSec = scenes.reduce((acc, s) => Math.max(acc, s.endSec), 81.5);
  return {
    durationInFrames: Math.max(1, Math.round(maxEndSec * fps)),
    fps,
    width: 1080,
    height: 1920,
  };
};

const TagPill: React.FC<{
  innerRef: React.RefObject<HTMLDivElement | null>;
  label: string;
  sublabel?: string;
  accent?: string;
  opacity: number;
}> = ({ innerRef, label, sublabel, accent = "#0284c7", opacity }) => (
  <div
    ref={innerRef}
    style={{
      position: "absolute",
      left: 0,
      top: 0,
      opacity,
      pointerEvents: "none",
      transform: "translate(-9999px, -9999px)",
      zIndex: 25,
    }}
  >
    <div
      style={{
        transform: "translate(-50%, -118%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.9)",
          border: `2px solid ${accent}`,
          borderRadius: 12,
          padding: "10px 18px",
          color: "#ffffff",
          textAlign: "center",
          boxShadow: "0 10px 24px rgba(15, 23, 42, 0.25)",
          whiteSpace: "nowrap",
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "0.08em",
          }}
        >
          {label}
        </div>
        {sublabel && (
          <div
            style={{
              fontSize: 17,
              fontWeight: 600,
              color: "#bae6fd",
              marginTop: 2,
            }}
          >
            {sublabel}
          </div>
        )}
      </div>
      <div
        style={{
          width: 3,
          height: 26,
          backgroundColor: accent,
        }}
      />
      <div
        style={{
          width: 14,
          height: 14,
          borderRadius: "50%",
          backgroundColor: accent,
          border: "3px solid #ffffff",
        }}
      />
    </div>
  </div>
);

export const ThreeGorgesDam: React.FC<ThreeGorgesDamProps> = ({
  scenes = DEFAULT_THREE_GORGES_SCENES,
  voiceoverVolume = 1.0,
  backgroundMusicVolume = 0.11,
  sfxVolume = 0.16,
  showCaptions = true,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height, durationInFrames } = useVideoConfig();
  const currentSec = frame / fps;

  const activeScene = resolveActiveScene(currentSec, scenes);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const worldRef = useRef<ThreeGorgesWorld | null>(null);

  // Refs for direct synchronous 3D-to-2D screen marker positioning
  const yangtzeRef = useRef<HTMLDivElement | null>(null);
  const diversionRef = useRef<HTMLDivElement | null>(null);
  const cofferdamRef = useRef<HTMLDivElement | null>(null);
  const spillwayRef = useRef<HTMLDivElement | null>(null);
  const turbineRef = useRef<HTMLDivElement | null>(null);
  const generatorRef = useRef<HTMLDivElement | null>(null);
  const shipLocksRef = useRef<HTMLDivElement | null>(null);
  const spanLineRef = useRef<SVGLineElement | null>(null);
  const spanBadgeRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!worldRef.current) {
      worldRef.current = new ThreeGorgesWorld(canvas, width, height);
    }
    const markers: ProjectedMarkers = worldRef.current.updateAndRender(activeScene);

    const placeMarker = (
      el: HTMLDivElement | null,
      pt: { x: number; y: number; visible: boolean }
    ) => {
      if (!el) return;
      if (!pt.visible) {
        el.style.transform = "translate(-9999px, -9999px)";
        return;
      }
      const clampedX = Math.max(150, Math.min(width - 150, pt.x));
      const clampedY = Math.max(240, Math.min(height - 340, pt.y));
      el.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0)`;
    };

    placeMarker(yangtzeRef.current, markers.yangtzeRiver);
    placeMarker(diversionRef.current, markers.diversionChannel);
    placeMarker(cofferdamRef.current, markers.cofferdam);
    placeMarker(spillwayRef.current, markers.spillway);
    placeMarker(turbineRef.current, markers.turbine);
    placeMarker(generatorRef.current, markers.generator);
    placeMarker(shipLocksRef.current, markers.shipLocks);

    if (spanLineRef.current && spanBadgeRef.current) {
      const lx = Math.max(80, Math.min(width - 200, markers.damSpanLeft.x));
      const rx = Math.max(200, Math.min(width - 80, markers.damSpanRight.x));
      const sy = Math.max(300, Math.min(height - 460, (markers.damSpanLeft.y + markers.damSpanRight.y) * 0.5 - 50));
      spanLineRef.current.setAttribute("x1", lx.toFixed(1));
      spanLineRef.current.setAttribute("y1", sy.toFixed(1));
      spanLineRef.current.setAttribute("x2", rx.toFixed(1));
      spanLineRef.current.setAttribute("y2", sy.toFixed(1));
      spanBadgeRef.current.style.transform = `translate3d(${((lx + rx) * 0.5).toFixed(1)}px, ${(sy - 14).toFixed(1)}px, 0)`;
    }
  }, [activeScene, width, height]);

  useLayoutEffect(() => {
    return () => {
      worldRef.current?.dispose();
      worldRef.current = null;
    };
  }, []);

  const safeVoVol = clampVolume(voiceoverVolume, 1.0, "voiceoverVolume");
  const safeBgVol = clampVolume(backgroundMusicVolume, 0.11, "backgroundMusicVolume");
  const safeSfxVol = clampVolume(sfxVolume, 0.16, "sfxVolume");

  const activeCaption = THREE_GORGES_CAPTIONS.find(
    (c) => currentSec >= c.startSec && currentSec <= c.endSec
  );

  // Label opacities per scene
  const opYangtze =
    activeScene.id === "challenge"
      ? interpolate(activeScene.t, [0.1, 0.3, 0.85, 1.0], [0, 1, 1, 0])
      : 0;
  const opDiversion =
    activeScene.id === "diversion"
      ? interpolate(activeScene.t, [0.08, 0.25, 0.9, 1.0], [0, 1, 1, 0])
      : 0;
  const opCofferdam =
    activeScene.id === "diversion"
      ? interpolate(activeScene.t, [0.42, 0.58, 0.92, 1.0], [0, 1, 1, 0])
      : 0;
  const opSpan =
    activeScene.id === "concreteDam"
      ? interpolate(activeScene.t, [0.58, 0.72, 0.95, 1.0], [0, 1, 1, 0])
      : 0;
  const opSpillway =
    activeScene.id === "spillways"
      ? interpolate(activeScene.t, [0.15, 0.3, 0.9, 1.0], [0, 1, 1, 0])
      : 0;
  const opTurbine =
    activeScene.id === "powerhouse"
      ? interpolate(activeScene.t, [0.22, 0.38, 0.92, 1.0], [0, 1, 1, 0])
      : 0;
  const opGenerator =
    activeScene.id === "powerhouse"
      ? interpolate(activeScene.t, [0.32, 0.48, 0.92, 1.0], [0, 1, 1, 0])
      : 0;
  const opShipLocks =
    activeScene.id === "shipLocks"
      ? interpolate(activeScene.t, [0.12, 0.28, 0.9, 1.0], [0, 1, 1, 0])
      : 0;

  // Finale 22,500 MW stat animation (Scene 9, t > 0.34 -> ~73.1s onward)
  const statReveal =
    activeScene.id === "finalReveal"
      ? spring({
          frame: frame - Math.round((scenes[8].startSec + 4.0) * fps),
          fps,
          config: { damping: 16, stiffness: 110 },
        })
      : 0;
  const mwNumber =
    activeScene.id === "finalReveal"
      ? Math.round(
          interpolate(activeScene.t, [0.32, 0.72], [0, 22500], {
            easing: Easing.out(Easing.cubic),
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        )
      : 0;

  const sceneStartSec = (id: string) =>
    scenes.find((s) => s.id === id)?.startSec ?? 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#eef4fa",
        fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
      }}
    >
      {/* Real-time 3D WebGL World Canvas */}
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
        }}
      />

      {/* Audio Layer: Voiceover + Documentary Music + Scene Engineering SFX */}
      <Audio src={staticFile("audio/three-gorges-vo.mp3")} volume={safeVoVol} />

      {safeBgVol > 0 && (
        <Audio
          src={staticFile("audio/three-gorges-music.mp3")}
          volume={(f) => {
            const fadeIn = interpolate(f, [0, 45], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const fadeOut = interpolate(
              f,
              [durationInFrames - 75, durationInFrames],
              [1, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            return safeBgVol * fadeIn * fadeOut;
          }}
        />
      )}

      {safeSfxVol > 0 && (
        <>
          {/* Flowing Yangtze river (Scenes 1–2) */}
          <Sequence
            from={Math.round(sceneStartSec("challenge") * fps)}
            durationInFrames={Math.round(14 * fps)}
          >
            <Audio src={staticFile("audio/tg-sfx-river.mp3")} volume={safeSfxVol * 0.75} />
          </Sequence>
          {/* Construction & concrete blocks (Scenes 3–4) */}
          <Sequence
            from={Math.round((sceneStartSec("diversion") + 3) * fps)}
            durationInFrames={Math.round(9 * fps)}
          >
            <Audio src={staticFile("audio/tg-sfx-construction.mp3")} volume={safeSfxVol * 0.85} />
          </Sequence>
          <Sequence
            from={Math.round((sceneStartSec("concreteDam") + 1) * fps)}
            durationInFrames={Math.round(9 * fps)}
          >
            <Audio src={staticFile("audio/tg-sfx-construction.mp3")} volume={safeSfxVol * 0.95} />
          </Sequence>
          {/* Spillway gates & rushing water (Scene 5) */}
          <Sequence
            from={Math.round((sceneStartSec("spillways") + 2.5) * fps)}
            durationInFrames={Math.round(8.5 * fps)}
          >
            <Audio src={staticFile("audio/tg-sfx-spillway.mp3")} volume={safeSfxVol * 0.9} />
          </Sequence>
          {/* Hydroelectric turbine & generator hum (Scene 6) */}
          <Sequence
            from={Math.round(sceneStartSec("powerhouse") * fps)}
            durationInFrames={Math.round(8.5 * fps)}
          >
            <Audio src={staticFile("audio/tg-sfx-turbine.mp3")} volume={safeSfxVol * 0.85} />
          </Sequence>
          {/* Five-stage ship locks & vessel horn (Scene 7) */}
          <Sequence
            from={Math.round(sceneStartSec("shipLocks") * fps)}
            durationInFrames={Math.round(7.5 * fps)}
          >
            <Audio src={staticFile("audio/tg-sfx-shiplock.mp3")} volume={safeSfxVol * 0.85} />
          </Sequence>
          {/* Reservoir fill + final flowing water (Scenes 8–9) */}
          <Sequence
            from={Math.round(sceneStartSec("fillReservoir") * fps)}
            durationInFrames={Math.round(7 * fps)}
          >
            <Audio src={staticFile("audio/tg-sfx-river.mp3")} volume={safeSfxVol * 0.7} />
          </Sequence>
          <Sequence
            from={Math.round((sceneStartSec("finalReveal") + 3.8) * fps)}
            durationInFrames={Math.round(2 * fps)}
          >
            <Audio src={staticFile("audio/tg-sfx-chime.mp3")} volume={safeSfxVol * 1.1} />
          </Sequence>
        </>
      )}

      {/* Top Documentary Chapter Header (Shorts safe zone) */}
      <div
        style={{
          position: "absolute",
          top: 108,
          left: 48,
          right: 48,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          pointerEvents: "none",
          zIndex: 30,
        }}
      >
        <div
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.92)",
            border: "1.5px solid #cbd5e1",
            borderRadius: 12,
            padding: "10px 18px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            boxShadow: "0 6px 18px rgba(15,23,42,0.08)",
          }}
        >
          <span
            style={{
              backgroundColor: "#0284c7",
              color: "#ffffff",
              fontSize: 18,
              fontWeight: 800,
              padding: "4px 10px",
              borderRadius: 6,
            }}
          >
            0{activeScene.index + 1} / 09
          </span>
          <span
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: "#0f172a",
              letterSpacing: "-0.01em",
            }}
          >
            {activeScene.title}
          </span>
        </div>

        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.86)",
            color: "#f8fafc",
            borderRadius: 10,
            padding: "8px 16px",
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: "0.1em",
          }}
        >
          PLAIN LOGIC 3D
        </div>
      </div>

      {/* Screen-Projected 3D Technical Labels */}
      <TagPill
        innerRef={yangtzeRef}
        label="YANGTZE RIVER, CHINA"
        sublabel="Dam Construction Site"
        accent="#0284c7"
        opacity={opYangtze}
      />
      <TagPill
        innerRef={diversionRef}
        label="DIVERSION CHANNEL"
        sublabel="Guides river around work site"
        accent="#0ea5e9"
        opacity={opDiversion}
      />
      <TagPill
        innerRef={cofferdamRef}
        label="COFFERDAM"
        sublabel="Keeps construction zone dry"
        accent="#d97706"
        opacity={opCofferdam}
      />
      <TagPill
        innerRef={spillwayRef}
        label="SPILLWAY"
        sublabel="Steel gates release excess water"
        accent="#0284c7"
        opacity={opSpillway}
      />
      <TagPill
        innerRef={turbineRef}
        label="TURBINE"
        sublabel="Spun by rushing penstock water"
        accent="#f59e0b"
        opacity={opTurbine}
      />
      <TagPill
        innerRef={generatorRef}
        label="GENERATOR"
        sublabel="Produces electrical power"
        accent="#2563eb"
        opacity={opGenerator}
      />
      <TagPill
        innerRef={shipLocksRef}
        label="FIVE-STAGE SHIP LOCKS"
        sublabel="Lift & lower vessels past dam"
        accent="#ea580c"
        opacity={opShipLocks}
      />

      {/* Scene 4: 2.3 km Measurement Indicator */}
      <svg
        width={width}
        height={height}
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: opSpan,
          zIndex: 24,
        }}
      >
        <line
          ref={spanLineRef}
          x1="140"
          y1="720"
          x2="940"
          y2="720"
          stroke="#0f172a"
          strokeWidth="4"
          strokeDasharray="10 8"
        />
      </svg>
      <div
        ref={spanBadgeRef}
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          opacity: opSpan,
          pointerEvents: "none",
          zIndex: 26,
        }}
      >
        <div
          style={{
            transform: "translate(-50%, -100%)",
            backgroundColor: "#0f172a",
            color: "#fde047",
            border: "2.5px solid #fde047",
            borderRadius: 12,
            padding: "8px 20px",
            fontSize: 24,
            fontWeight: 900,
            whiteSpace: "nowrap",
          }}
        >
          OVER 2.3 KILOMETRES (2,309 m)
        </div>
      </div>

      {/* Scene 9: 22,500 MW Final Stat Overlay */}
      {activeScene.id === "finalReveal" && statReveal > 0.02 && (
        <div
          style={{
            position: "absolute",
            top: 235,
            left: 84,
            right: 84,
            transform: `scale(${statReveal})`,
            opacity: statReveal,
            backgroundColor: "rgba(15, 23, 42, 0.92)",
            border: "3px solid #38bdf8",
            borderRadius: 22,
            padding: "26px 32px",
            textAlign: "center",
            boxShadow: "0 18px 40px rgba(15,23,42,0.35)",
            zIndex: 35,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              fontSize: 20,
              fontWeight: 800,
              color: "#7dd3fc",
              letterSpacing: "0.18em",
            }}
          >
            THREE GORGES DAM • COMPLETED
          </div>
          <div
            style={{
              fontSize: 82,
              fontWeight: 900,
              color: "#ffffff",
              lineHeight: 1.05,
              marginTop: 8,
            }}
          >
            {mwNumber.toLocaleString()} MW
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 800,
              color: "#fde047",
              letterSpacing: "0.14em",
              marginTop: 6,
            }}
          >
            INSTALLED GENERATING CAPACITY
          </div>
        </div>
      )}

      {/* Synchronized YouTube Shorts Safe-Zone Captions */}
      {showCaptions && activeCaption && (
        <div
          style={{
            position: "absolute",
            bottom: 240,
            left: 52,
            right: 88,
            display: "flex",
            justifyContent: "center",
            zIndex: 40,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(15, 23, 42, 0.9)",
              border: "2px solid rgba(56, 189, 248, 0.45)",
              color: "#ffffff",
              padding: "16px 24px",
              borderRadius: 16,
              fontSize: 34,
              fontWeight: 800,
              lineHeight: 1.28,
              textAlign: "center",
              boxShadow: "0 12px 30px rgba(0,0,0,0.32)",
            }}
          >
            {activeCaption.highlight &&
            activeCaption.text.includes(activeCaption.highlight) ? (
              <>
                {activeCaption.text.split(activeCaption.highlight)[0]}
                <span style={{ color: "#38bdf8" }}>
                  {activeCaption.highlight}
                </span>
                {activeCaption.text.split(activeCaption.highlight)[1]}
              </>
            ) : (
              activeCaption.text
            )}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
