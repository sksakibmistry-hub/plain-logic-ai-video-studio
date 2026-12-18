import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CameraStage,
  ParallaxLayer,
  SceneTransitionShell,
} from "../../studio2d/CameraStage";
import { StudioSvgDefs } from "../../studio2d/SvgDefs";
import {
  CenteredEditorialHeader,
  SvgCalloutPin,
} from "../../studio2d/primitives";
import { EASE_OUT_EXPO, STUDIO_THEME } from "../../studio2d/theme";

/**
 * Scene 4: Animated 2D Engineering Stress Test —
 * Seismic waves below + typhoon wind gusts above + flexible truss deck & tuned mass dampers.
 */
export const FlexibleEngineeringScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();

  const quakeShake =
    frame > 85 && frame < 230
      ? Math.sin(frame * 0.85) * 9 * Math.sin(((frame - 85) / 145) * Math.PI)
      : 0;
  const windOffset = (frame * 14) % 420;
  const deckFlex = Math.sin(frame * 0.16) * 14;
  const damperSwing = Math.sin(frame * 0.16 + Math.PI) * 18;

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 0, y: 10, zoom: 1.0 },
          { frame: duration, x: 0, y: -10, zoom: 1.06 },
        ]}
      >
        <ParallaxLayer depth={0.25} baseScale={1.06}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="ak4" />
            <rect width="1920" height="1080" fill="#071326" />
            <rect width="1920" height="1080" fill="url(#ak4-grid)" />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.0}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="ak4h" />

            {/* Seabed & Fault Line Zone */}
            <rect x="0" y="760" width="1920" height="320" fill="#1c1917" />
            <rect x="0" y="690" width="1920" height="75" fill="url(#ak4h-sea-strait)" opacity="0.6" />

            {/* Animated Seismic Wave Rings & Fault Crack */}
            {frame > 75 && (
              <g opacity={interpolate(frame, [75, 110], [0, 1], { extrapolateRight: "clamp" })}>
                {[0, 1, 2].map((ring) => {
                  const r = ((frame * 5 + ring * 95) % 280) + 30;
                  const op = Math.max(0, 1 - r / 310);
                  return (
                    <circle
                      key={ring}
                      cx="960"
                      cy="840"
                      r={r}
                      stroke="#f43f5e"
                      strokeWidth="3.5"
                      opacity={op * 0.75}
                      fill="none"
                    />
                  );
                })}
                <path
                  d="M 880 865 L 930 825 L 965 855 L 1020 805 L 1055 835"
                  stroke="#fb7185"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            )}

            {/* Animated Typhoon Wind Streamlines */}
            {frame > 135 && (
              <g opacity={interpolate(frame, [135, 175], [0, 0.85], { extrapolateRight: "clamp" })}>
                {[310, 385, 460].map((wy, idx) => (
                  <path
                    key={wy}
                    d={`M ${120 + windOffset + idx * 90} ${wy} Q ${290 + windOffset + idx * 90} ${wy - 22}, ${460 + windOffset + idx * 90} ${wy}`}
                    stroke="#38bdf8"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    fill="none"
                    filter="url(#ak4h-glow)"
                  />
                ))}
              </g>
            )}

            {/* Flexible Suspension Bridge Cross-Section */}
            <g transform={`translate(${quakeShake}, 0)`} filter="url(#ak4h-shadow)">
              {/* Two flexible steel towers */}
              {[520, 1400].map((tx) => (
                <g key={tx}>
                  <rect x={tx - 16} y="275" width="32" height="485" rx="4" fill="url(#ak4h-steel-pylon)" />
                  {/* Tuned Mass Damper Pendulum inside tower */}
                  <line x1={tx} y1="350" x2={tx + damperSwing} y2="415" stroke="#fbbf24" strokeWidth="4" />
                  <circle cx={tx + damperSwing} cy="422" r="14" fill="#fbbf24" filter="url(#ak4h-glow)" />
                </g>
              ))}

              {/* Main cable flexing gently */}
              <path
                d={`M 160 580 Q 340 460 520 278 Q 960 ${745 + deckFlex} 1400 278 Q 1580 460 1760 580`}
                stroke="#e2e8f0"
                strokeWidth="6.5"
                fill="none"
              />

              {/* Flexible aerodynamic truss deck */}
              <path
                d={`M 140 580 Q 960 ${580 + deckFlex} 1780 580`}
                stroke="#38bdf8"
                strokeWidth="18"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d={`M 140 580 Q 960 ${580 + deckFlex} 1780 580`}
                stroke="#0f172a"
                strokeWidth="8"
                strokeDasharray="16 12"
                fill="none"
              />
            </g>

            {/* Engineering Callouts */}
            <SvgCalloutPin
              startFrame={90}
              targetX={960}
              targetY={830}
              elbowX={780}
              elbowY={720}
              boxX={450}
              boxY={692}
              boxWidth={320}
              label="SEISMIC RESILIENCE"
              sublabel="Absorbs tectonic fault shifts"
              accent="#fb7185"
            />
            <SvgCalloutPin
              startFrame={155}
              targetX={520 + damperSwing}
              targetY={422}
              elbowX={380}
              elbowY={330}
              boxX={110}
              boxY={302}
              boxWidth={260}
              label="WIND DAMPERS"
              sublabel="Counteracts typhoon gusts"
              accent="#38bdf8"
            />
            <SvgCalloutPin
              startFrame={235}
              targetX={960}
              targetY={580 + deckFlex}
              elbowX={1130}
              elbowY={480}
              boxX={1145}
              boxY={452}
              boxWidth={320}
              label="FLEXIBLE TRUSS DECK"
              sublabel="Aerodynamic open-truss girder"
              accent="#fbbf24"
            />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Extreme Engineering"
            title="Built for Earthquakes & Typhoon Winds"
            highlightText="Earthquakes"
            accentColor="#fb7185"
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 5: Suspension Bridge Anatomy over real sunset bridge photo (akashi-sunset.jpg)
 * highlighting the main cables & vertical hangers.
 */
export const AkashiSuspensionScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const cableGlow = interpolate(frame, [12, 70], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dashFlow = -(frame * 4.5);

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: -16, y: 8, zoom: 1.04 },
          { frame: duration, x: 16, y: -8, zoom: 1.12 },
        ]}
      >
        <ParallaxLayer depth={0.6} baseScale={1.08}>
          <Img
            src={staticFile("images/akashi-sunset.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "50% 48%",
              filter: "saturate(1.16) contrast(1.06)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(7,17,33,0.58) 0%, rgba(7,17,33,0.14) 48%, rgba(7,17,33,0.78) 100%)",
            }}
          />
        </ParallaxLayer>

        {/* Illuminated 2D Cable & Hanger Overlay aligned over the sunset bridge */}
        <ParallaxLayer depth={1.0}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="ak5" />
            <g opacity={cableGlow}>
              {/* Highlighted main cable curve */}
              <path
                d="M 120 980 Q 620 695, 1110 205 Q 1345 480, 1615 395"
                stroke="#fbbf24"
                strokeWidth="6"
                strokeDasharray="16 24"
                strokeDashoffset={dashFlow}
                fill="none"
                filter="url(#ak5-glow)"
              />
            </g>

            <SvgCalloutPin
              startFrame={18}
              targetX={850}
              targetY={470}
              elbowX={700}
              elbowY={355}
              boxX={360}
              boxY={328}
              boxWidth={330}
              label="ENORMOUS MAIN CABLES"
              sublabel="Carry full deck tension to towers"
              accent="#fbbf24"
            />
            <SvgCalloutPin
              startFrame={48}
              targetX={1240}
              targetY={500}
              elbowX={1385}
              elbowY={620}
              boxX={1400}
              boxY={594}
              boxWidth={310}
              label="VERTICAL HANGERS"
              sublabel="Suspend the roadway below"
              accent="#38bdf8"
            />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Suspension Design"
            title="Main Cables & Vertical Hangers"
            highlightText="Vertical Hangers"
            accentColor={STUDIO_THEME.colors.amberGold}
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 6: Illuminated Night Finale (akashi-night.jpg) with shimmering pearl lights
 * and clean closing summary.
 */
export const IlluminatedNightFinaleScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const outroPop = spring({
    frame: frame - 115,
    fps,
    config: { damping: 16, stiffness: 100 },
  });
  const shimmer = 0.45 + 0.35 * Math.sin(frame * 0.14);

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={16} fadeOutFrames={18}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 18, y: 10, zoom: 1.04 },
          { frame: duration, x: -16, y: -10, zoom: 1.12 },
        ]}
      >
        <ParallaxLayer depth={0.65} baseScale={1.08}>
          <Img
            src={staticFile("images/akashi-night.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "52% 48%",
              filter: "saturate(1.22) contrast(1.08)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(7,17,33,0.5) 0%, rgba(7,17,33,0.12) 48%, rgba(7,17,33,0.82) 100%)",
            }}
          />
        </ParallaxLayer>

        {/* Subtle pearl-light shimmer halo */}
        <ParallaxLayer depth={0.9}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <circle cx="1180" cy="270" r="190" fill="#38bdf8" opacity={shimmer * 0.14} />
            <circle cx="840" cy="390" r="170" fill="#f472b6" opacity={shimmer * 0.12} />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Plain Logic"
            title="Engineering & Design in Harmony"
            highlightText="Engineering & Design"
            accentColor="#f472b6"
            opacity={outroPop}
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};
