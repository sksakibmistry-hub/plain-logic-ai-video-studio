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
 * Scene 3: How Does It Stay Up?
 * Compares impossible multi-pier rows over steep mountain cliffs vs Langkawi's
 * single inclined 82 m pylon & 8 suspension cables (paired with langkawi-cablecar.jpg).
 */
export const InclinedPylonScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pierCrossFade = interpolate(frame, [52, 130], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pylonGrow = spring({
    frame: frame - 115,
    fps,
    config: { damping: 16, stiffness: 90 },
  });
  const cablesDraw = interpolate(frame, [170, 275], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dashFlow = -(frame * 4.5);

  const pylonBaseX = 480;
  const pylonBaseY = 740;
  const pylonTopX = 480 + 135 * pylonGrow;
  const pylonTopY = 740 - 525 * pylonGrow;

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 10, y: 8, zoom: 1.0 },
          { frame: duration, x: -12, y: -8, zoom: 1.06 },
        ]}
      >
        <ParallaxLayer depth={0.25} baseScale={1.08}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="lk3" />
            <rect width="1920" height="1080" fill="url(#lk3-sky-dusk)" />
            <rect width="1920" height="1080" fill="url(#lk3-grid)" />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.0}>
          {/* Left: Real vertical photo showing inclined pylon + cables + cable car */}
          <div
            style={{
              position: "absolute",
              left: 112,
              top: 170,
              width: 500,
              height: 715,
              borderRadius: 28,
              overflow: "hidden",
              border: "2.5px solid rgba(56, 189, 248, 0.5)",
              boxShadow: "0 26px 68px rgba(2, 6, 23, 0.8)",
            }}
          >
            <Img
              src={staticFile("images/langkawi-cablecar.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 48%",
              }}
            />
          </div>

          {/* Right: Interactive 2D Steep-Terrain Inclined Pylon Diagram */}
          <div
            style={{
              position: "absolute",
              right: 112,
              top: 190,
              width: 1060,
              height: 685,
              borderRadius: 28,
              overflow: "hidden",
              border: "2px solid rgba(56, 189, 248, 0.4)",
              background: "rgba(7, 17, 33, 0.88)",
              boxShadow: "0 24px 60px rgba(2, 6, 23, 0.65)",
            }}
          >
            <svg width="1060" height="685" viewBox="0 0 1060 685" fill="none">
              <StudioSvgDefs prefix="lk3h" />
              <rect width="1060" height="685" fill="url(#lk3h-grid)" />

              {/* Steep mountain ridge & deep gorge */}
              <path
                d="M 0 420 L 210 470 L 340 605 L 550 655 L 780 570 L 920 440 L 1060 400 L 1060 685 L 0 685 Z"
                fill="url(#lk3h-hill-warm)"
              />

              {/* PHASE A: Crossed-out traditional row of support piers */}
              {pierCrossFade > 0.02 && (
                <g opacity={pierCrossFade}>
                  {[220, 380, 540, 700, 860].map((px) => (
                    <g key={px}>
                      <rect x={px - 10} y="430" width="20" height="215" fill="#64748b" opacity="0.65" />
                      <line x1={px - 18} y1="490" x2={px + 18} y2="530" stroke="#f43f5e" strokeWidth="5" />
                      <line x1={px + 18} y1="490" x2={px - 18} y2="530" stroke="#f43f5e" strokeWidth="5" />
                    </g>
                  ))}
                  <rect x="295" y="545" width="470" height="52" rx="12" fill="rgba(127,29,29,0.92)" stroke="#fb7185" strokeWidth="2" />
                  <text x="530" y="578" textAnchor="middle" fill="#ffffff" fontSize="19" fontWeight="800">
                    STEEP TERRAIN BLOCKS MULTIPLE PIERS
                  </text>
                </g>
              )}

              {/* Curved pedestrian walkway deck across gorge */}
              <path
                d="M 90 425 Q 530 480, 955 415"
                stroke="url(#lk3h-steel-deck)"
                strokeWidth="22"
                strokeLinecap="round"
                fill="none"
              />

              {/* PHASE B: Large Inclined Steel Pylon + Suspension Cables */}
              <g opacity={pylonGrow}>
                {/* Single mountain-side concrete foundation */}
                <polygon points="445,625 515,625 505,585 455,585" fill="url(#lk3h-concrete-light)" />
                {/* Inclined lattice pylon */}
                <line
                  x1={pylonBaseX}
                  y1="600"
                  x2={pylonTopX}
                  y2={pylonTopY}
                  stroke="#38bdf8"
                  strokeWidth="20"
                  strokeLinecap="round"
                />
                <line
                  x1={pylonBaseX}
                  y1="600"
                  x2={pylonTopX}
                  y2={pylonTopY}
                  stroke="#e0f2fe"
                  strokeWidth="8"
                  strokeDasharray="12 10"
                />
                <circle cx={pylonTopX} cy={pylonTopY} r="9" fill="#fbbf24" filter="url(#lk3h-glow)" />
              </g>

              {/* 8 Stay Cables fanning from inclined pylon tip to curved deck */}
              {[180, 290, 400, 510, 620, 730, 840, 920].map((dx) => {
                const t = (dx - 90) / (955 - 90);
                const u = 1 - t;
                const dy = u * u * 425 + 2 * u * t * 480 + t * t * 415;
                const len = Math.hypot(dx - pylonTopX, dy - pylonTopY);
                return (
                  <g key={dx}>
                    <line
                      x1={pylonTopX}
                      y1={pylonTopY}
                      x2={dx}
                      y2={dy}
                      stroke="#bae6fd"
                      strokeWidth="3"
                      strokeDasharray={len}
                      strokeDashoffset={len * (1 - cablesDraw)}
                    />
                    {cablesDraw > 0.7 && (
                      <line
                        x1={dx}
                        y1={dy}
                        x2={pylonTopX}
                        y2={pylonTopY}
                        stroke="#fbbf24"
                        strokeWidth="3"
                        strokeDasharray="10 20"
                        strokeDashoffset={dashFlow}
                      />
                    )}
                  </g>
                );
              })}

              <SvgCalloutPin
                startFrame={155}
                targetX={575}
                targetY={300}
                elbowX={430}
                elbowY={205}
                boxX={115}
                boxY={178}
                boxWidth={305}
                label="LARGE INCLINED PYLON"
                sublabel="Single tilted steel mast anchor"
                accent="#38bdf8"
              />
              <SvgCalloutPin
                startFrame={235}
                targetX={750}
                targetY={345}
                elbowX={805}
                elbowY={235}
                boxX={715}
                boxY={165}
                boxWidth={305}
                label="SUSPENSION CABLES"
                sublabel="Hold curved deck over gorge"
                accent="#fbbf24"
              />
            </svg>
          </div>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Structural Solution"
            title="Inclined Pylon & Suspension Cables"
            highlightText="Inclined Pylon"
            accentColor={STUDIO_THEME.colors.skyBlue}
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 4: Transparent Glass Walkway Panels revealing the rainforest below.
 */
export const GlassPanelsWalkwayScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const panelReveal = spring({
    frame: frame - 34,
    fps,
    config: { damping: 16, stiffness: 110 },
  });
  const shimmerX = interpolate(frame, [45, 220], [-200, 1900], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 0, y: 12, zoom: 1.0 },
          { frame: duration, x: 0, y: -12, zoom: 1.08 },
        ]}
      >
        {/* Depth 0.3: Deep Rainforest Canopy Floor seen from above */}
        <ParallaxLayer depth={0.35} baseScale={1.08}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="lk4" />
            <rect width="1920" height="1080" fill="#052e16" />
            {/* Layered emerald treetops */}
            {[
              { x: 240, y: 520, r: 170, c: "#166534" },
              { x: 540, y: 690, r: 190, c: "#15803d" },
              { x: 960, y: 550, r: 210, c: "#16a34a" },
              { x: 1360, y: 640, r: 185, c: "#15803d" },
              { x: 1680, y: 490, r: 165, c: "#166534" },
              { x: 760, y: 340, r: 155, c: "#14532d" },
              { x: 1180, y: 370, r: 165, c: "#14532d" },
            ].map((tree, idx) => (
              <circle key={idx} cx={tree.x} cy={tree.y} r={tree.r} fill={tree.c} opacity="0.88" />
            ))}
          </svg>
        </ParallaxLayer>

        {/* Depth 1.0: Curved Walkway Deck with Transparent Glass Cutout Sections */}
        <ParallaxLayer depth={1.0}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="lk4h" />

            {/* Outer steel walkway frame curving across the canopy */}
            <path
              d="M 140 690 Q 960 350, 1780 690"
              stroke="#cbd5e1"
              strokeWidth="150"
              strokeLinecap="round"
              fill="none"
              filter="url(#lk4h-shadow)"
            />
            <path
              d="M 140 690 Q 960 350, 1780 690"
              stroke="#475569"
              strokeWidth="126"
              strokeLinecap="round"
              fill="none"
            />

            {/* Transparent Glass Floor Panels embedded along the curve */}
            {panelReveal > 0.02 &&
              [
                { x: 640, y: 550, rot: -14 },
                { x: 960, y: 520, rot: 0 },
                { x: 1280, y: 550, rot: 14 },
              ].map((panel, idx) => (
                <g
                  key={idx}
                  transform={`translate(${panel.x}, ${panel.y}) rotate(${panel.rot}) scale(${panelReveal})`}
                >
                  <rect
                    x="-95"
                    y="-48"
                    width="190"
                    height="96"
                    rx="12"
                    fill="rgba(34, 211, 238, 0.22)"
                    stroke="#67e8f9"
                    strokeWidth="4"
                    filter="url(#lk4h-glow)"
                  />
                  {/* Treetops clearly visible through glass */}
                  <circle cx="-28" cy="8" r="24" fill="#22c55e" opacity="0.72" />
                  <circle cx="24" cy="-6" r="28" fill="#16a34a" opacity="0.72" />
                  {/* Specular glass reflection streak */}
                  <line x1="-60" y1="-34" x2="-20" y2="34" stroke="#ffffff" strokeWidth="6" opacity="0.45" />
                </g>
              ))}

            {/* Light sweep */}
            <line
              x1={shimmerX}
              y1="380"
              x2={shimmerX + 90}
              y2="780"
              stroke="#ffffff"
              strokeWidth="14"
              opacity="0.16"
            />

            <SvgCalloutPin
              startFrame={60}
              targetX={960}
              targetY={520}
              elbowX={1120}
              elbowY={350}
              boxX={1135}
              boxY={320}
              boxWidth={335}
              label="TRANSPARENT GLASS PANELS"
              sublabel="Direct view down to the rainforest"
              accent="#22d3ee"
            />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Skywalk Experience"
            title="Glass Panels Above the Forest"
            highlightText="Glass Panels"
            accentColor={STUDIO_THEME.colors.electricCyan}
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 5: Closing Finale (langkawi-curve.jpg) celebrating the landscape from above.
 */
export const LangkawiFinaleScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const outroPop = spring({
    frame: frame - 18,
    fps,
    config: { damping: 16, stiffness: 100 },
  });

  const stats = [
    { label: "Layout", value: "Curved Deck", color: "#fbbf24" },
    { label: "Support", value: "Inclined Pylon", color: "#38bdf8" },
    { label: "Viewpoint", value: "Glass Panels", color: "#22d3ee" },
  ];

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={16} fadeOutFrames={18}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 10, y: 8, zoom: 1.04 },
          { frame: duration, x: -10, y: -8, zoom: 1.12 },
        ]}
      >
        <ParallaxLayer depth={0.6} baseScale={1.08}>
          <Img
            src={staticFile("images/langkawi-curve.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "52% 45%",
              filter: "saturate(1.18) contrast(1.06)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(180deg, rgba(7,17,33,0.56) 0%, rgba(7,17,33,0.2) 48%, rgba(7,17,33,0.85) 100%)",
            }}
          />
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Plain Logic"
            title="Experience the Landscape From Above"
            highlightText="From Above"
            accentColor={STUDIO_THEME.colors.amberGold}
            opacity={outroPop}
          />

          <div
            style={{
              position: "absolute",
              bottom: 185,
              left: 240,
              right: 240,
              display: "flex",
              gap: 24,
              opacity: outroPop,
              transform: `translateY(${(1 - outroPop) * 24}px)`,
            }}
          >
            {stats.map((s) => (
              <div
                key={s.label}
                style={{
                  flex: 1,
                  background: STUDIO_THEME.colors.slateCard,
                  border: `2px solid ${s.color}`,
                  borderRadius: 20,
                  padding: "20px 26px",
                  textAlign: "center",
                  boxShadow: "0 18px 46px rgba(2, 6, 23, 0.65)",
                }}
              >
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: s.color,
                  }}
                >
                  {s.label}
                </div>
                <div
                  style={{
                    fontSize: 34,
                    fontWeight: 900,
                    color: "#ffffff",
                    marginTop: 6,
                  }}
                >
                  {s.value}
                </div>
              </div>
            ))}
          </div>
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};
