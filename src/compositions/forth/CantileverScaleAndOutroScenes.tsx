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
  useAnimatedMetric,
} from "../../studio2d/primitives";
import { EASE_OUT_EXPO, STUDIO_THEME } from "../../studio2d/theme";

const CANTILEVER_CENTERS = [470, 960, 1450];

/**
 * Scene 3: Colourful 2D Cantilever Truss Bridge Engineering Diagram —
 * 3 iconic Forth Bridge steel diamond cantilevers extending outward to carry
 * a passing railway train, contrasting with cable-stayed & suspension designs.
 */
export const CantileverTrussScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();

  const trussReveal = interpolate(frame, [24, 155], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const armsExtend = interpolate(frame, [130, 255], [0, 1], {
    easing: EASE_OUT_EXPO,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const trainX = interpolate(frame, [245, duration], [-180, 1980], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dashFlow = -(frame * 4.5);

  const deckY = 635;
  const waterY = 795;

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 0, y: 12, zoom: 1.0 },
          { frame: 220, x: 0, y: -4, zoom: 1.05 },
          { frame: duration, x: 0, y: -12, zoom: 1.02 },
        ]}
      >
        <ParallaxLayer depth={0.2} baseScale={1.06}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="ft3" />
            <rect width="1920" height="1080" fill="url(#ft3-sky-dusk)" />
            <rect width="1920" height="1080" fill="url(#ft3-grid)" />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.0}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="ft3h" />

            {/* Firth of Forth Water */}
            <rect x="0" y={waterY} width="1920" height="290" fill="url(#ft3h-sea-strait)" />

            {/* 3 Iconic Double-Cantilever Steel Diamond Towers */}
            {CANTILEVER_CENTERS.map((cx) => {
              const armSpan = 195 * armsExtend;
              const topY = 290;
              const towerW = 46;
              return (
                <g key={cx} filter="url(#ft3h-shadow)" opacity={trussReveal}>
                  {/* Granite & concrete caissons in water */}
                  <rect x={cx - towerW - 22} y={waterY - 24} width="44" height="44" rx="5" fill="#94a3b8" />
                  <rect x={cx + towerW - 22} y={waterY - 24} width="44" height="44" rx="5" fill="#94a3b8" />

                  {/* Central steel vertical tower box */}
                  <line x1={cx - towerW} y1={waterY - 20} x2={cx - towerW + 12} y2={topY} stroke="#dc2626" strokeWidth="14" />
                  <line x1={cx + towerW} y1={waterY - 20} x2={cx + towerW - 12} y2={topY} stroke="#dc2626" strokeWidth="14" />
                  <line x1={cx - towerW + 12} y1={topY} x2={cx + towerW - 12} y2={topY} stroke="#ef4444" strokeWidth="12" />
                  {/* Internal tower X-bracing */}
                  <line x1={cx - towerW} y1={waterY - 20} x2={cx + towerW - 12} y2={topY} stroke="#f87171" strokeWidth="5" />
                  <line x1={cx + towerW} y1={waterY - 20} x2={cx - towerW + 12} y2={topY} stroke="#f87171" strokeWidth="5" />

                  {/* Extending Cantilever Arms (Left & Right) */}
                  {armsExtend > 0.02 && (
                    <g>
                      {/* Top tension chords sloping down to tip */}
                      <line x1={cx - towerW + 12} y1={topY} x2={cx - armSpan} y2={deckY - 12} stroke="#ef4444" strokeWidth="9" />
                      <line x1={cx + towerW - 12} y1={topY} x2={cx + armSpan} y2={deckY - 12} stroke="#ef4444" strokeWidth="9" />
                      {/* Curved bottom compression tubes */}
                      <path
                        d={`M ${cx - towerW} ${waterY - 24} Q ${cx - armSpan * 0.55} ${deckY + 45} ${cx - armSpan} ${deckY}`}
                        stroke="#b91c1c"
                        strokeWidth="12"
                        fill="none"
                      />
                      <path
                        d={`M ${cx + towerW} ${waterY - 24} Q ${cx + armSpan * 0.55} ${deckY + 45} ${cx + armSpan} ${deckY}`}
                        stroke="#b91c1c"
                        strokeWidth="12"
                        fill="none"
                      />
                      {/* Truss diagonal struts */}
                      <line x1={cx - armSpan * 0.45} y1={topY + (deckY - topY) * 0.38} x2={cx - armSpan * 0.65} y2={deckY + 12} stroke="#f87171" strokeWidth="5" />
                      <line x1={cx + armSpan * 0.45} y1={topY + (deckY - topY) * 0.38} x2={cx + armSpan * 0.65} y2={deckY + 12} stroke="#f87171" strokeWidth="5" />

                      {/* Animated Tension (top) & Compression (bottom) flow pulses */}
                      {armsExtend > 0.65 && (
                        <>
                          <line
                            x1={cx - armSpan}
                            y1={deckY - 12}
                            x2={cx - towerW + 12}
                            y2={topY}
                            stroke="#fde68a"
                            strokeWidth="4"
                            strokeDasharray="12 20"
                            strokeDashoffset={dashFlow}
                          />
                          <line
                            x1={cx + armSpan}
                            y1={deckY - 12}
                            x2={cx + towerW - 12}
                            y2={topY}
                            stroke="#fde68a"
                            strokeWidth="4"
                            strokeDasharray="12 20"
                            strokeDashoffset={dashFlow}
                          />
                        </>
                      )}
                    </g>
                  )}
                </g>
              );
            })}

            {/* Suspended central truss spans connecting the cantilevers + continuous rail deck */}
            <rect
              x="120"
              y={deckY - 12}
              width="1680"
              height="16"
              rx="4"
              fill="url(#ft3h-steel-deck)"
            />

            {/* Animated Passing Passenger Train */}
            <g transform={`translate(${trainX}, ${deckY - 34})`} filter="url(#ft3h-shadow)">
              {[0, 1, 2, 3].map((car) => (
                <g key={car} transform={`translate(${car * 88}, 0)`}>
                  <rect width="80" height="22" rx="6" fill={car === 3 ? "#fbbf24" : "#f8fafc"} stroke="#0f172a" strokeWidth="2" />
                  <rect x="10" y="5" width="14" height="8" rx="2" fill="#0284c7" />
                  <rect x="30" y="5" width="14" height="8" rx="2" fill="#0284c7" />
                  <rect x="50" y="5" width="14" height="8" rx="2" fill="#0284c7" />
                </g>
              ))}
            </g>

            {/* Engineering Callouts */}
            <SvgCalloutPin
              startFrame={150}
              targetX={960}
              targetY={420}
              elbowX={805}
              elbowY={275}
              boxX={455}
              boxY={248}
              boxWidth={335}
              label="CANTILEVER TOWER"
              sublabel="Balances loads symmetrically"
              accent="#fbbf24"
            />
            <SvgCalloutPin
              startFrame={205}
              targetX={1130}
              targetY={585}
              elbowX={1210}
              elbowY={355}
              boxX={1225}
              boxY={328}
              boxWidth={335}
              label="EXTENDING TRUSS ARMS"
              sublabel="Carry passing railway weight"
              accent="#38bdf8"
            />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Structural System"
            title="Cantilever Truss Bridge"
            highlightText="Cantilever Truss"
            accentColor="#ef4444"
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 4: Extraordinary Scale & UNESCO World Heritage Site
 * (50,000+ tonnes steel, 6.5M rivets, 2,467 m total length, paired with forth-piers.jpg).
 */
export const ScaleAndHeritageScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const steelTonnes = useAnimatedMetric(55, 165, 0, 50000);
  const rivetsTenths = useAnimatedMetric(155, 250, 0, 65); // 6.5 million
  const totalMeters = useAnimatedMetric(265, 365, 0, 2467);

  const unescoPop = spring({
    frame: frame - 510,
    fps,
    config: { damping: 16, stiffness: 110 },
  });
  const photoZoom = interpolate(frame, [0, duration], [1.0, 1.09]);

  const cards = [
    {
      kicker: "Steel Structure",
      value: `${steelTonnes.toLocaleString("en-US")}+ t`,
      sub: "Massive riveted steel trusses",
      color: "#ef4444",
      start: 42,
    },
    {
      kicker: "Precision Craft",
      value: `${(rivetsTenths / 10).toFixed(1)}M`,
      sub: "Hand-driven rivets holding the frame",
      color: "#fbbf24",
      start: 140,
    },
    {
      kicker: "Total Length",
      value: `${totalMeters.toLocaleString("en-US")} m`,
      sub: "Landmark of modern civil engineering",
      color: "#38bdf8",
      start: 252,
    },
  ];

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={14} fadeOutFrames={14}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 10, y: 8, zoom: 1.02 },
          { frame: duration, x: -10, y: -8, zoom: 1.07 },
        ]}
      >
        <ParallaxLayer depth={0.28} baseScale={1.12}>
          <Img
            src={staticFile("images/forth-piers.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "blur(26px) brightness(0.42)",
            }}
          />
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(110deg, rgba(7,17,33,0.74) 0%, rgba(7,17,33,0.92) 60%)",
            }}
          />
        </ParallaxLayer>

        <ParallaxLayer depth={1.0}>
          {/* Left: Vertical Forth Bridge Granite Piers & Red Cantilevers Photo */}
          <div
            style={{
              position: "absolute",
              left: 120,
              top: 170,
              width: 520,
              height: 715,
              borderRadius: 28,
              overflow: "hidden",
              border: "2.5px solid rgba(251, 146, 60, 0.55)",
              boxShadow: "0 26px 68px rgba(2, 6, 23, 0.8)",
            }}
          >
            <Img
              src={staticFile("images/forth-piers.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transform: `scale(${photoZoom})`,
              }}
            />
          </div>

          {/* Right: Animated Scale Metrics + UNESCO World Heritage Card */}
          <div
            style={{
              position: "absolute",
              right: 120,
              top: 195,
              width: 1020,
              display: "flex",
              flexDirection: "column",
              gap: 22,
            }}
          >
            {cards.map((c) => {
              const p = spring({
                frame: frame - c.start,
                fps,
                config: { damping: 16, stiffness: 115 },
              });
              return (
                <div
                  key={c.kicker}
                  style={{
                    opacity: Math.max(0.25, p),
                    transform: `translateX(${(1 - Math.min(1, Math.max(0, p))) * 40}px)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    background: STUDIO_THEME.colors.slateCard,
                    border: `2px solid ${c.color}`,
                    borderRadius: 20,
                    padding: "22px 34px",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 15,
                        fontWeight: 800,
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: c.color,
                      }}
                    >
                      {c.kicker}
                    </div>
                    <div style={{ fontSize: 22, color: "#cbd5e1", marginTop: 4 }}>
                      {c.sub}
                    </div>
                  </div>
                  <div style={{ fontSize: 52, fontWeight: 900, color: "#ffffff" }}>
                    {c.value}
                  </div>
                </div>
              );
            })}

            {/* UNESCO World Heritage Site Badge */}
            {unescoPop > 0.02 && (
              <div
                style={{
                  opacity: unescoPop,
                  transform: `translateY(${(1 - unescoPop) * 20}px)`,
                  display: "flex",
                  alignItems: "center",
                  gap: 22,
                  background: "rgba(6, 78, 59, 0.92)",
                  border: "2.5px solid #34d399",
                  borderRadius: 20,
                  padding: "20px 34px",
                }}
              >
                <div
                  style={{
                    padding: "10px 18px",
                    borderRadius: 12,
                    backgroundColor: "#34d399",
                    color: "#022c22",
                    fontSize: 18,
                    fontWeight: 900,
                    letterSpacing: "0.1em",
                  }}
                >
                  UNESCO
                </div>
                <div>
                  <div style={{ fontSize: 28, fontWeight: 900, color: "#ffffff" }}>
                    Active Railway &amp; World Heritage Site
                  </div>
                  <div style={{ fontSize: 19, color: "#a7f3d0", marginTop: 2 }}>
                    Still carrying daily passenger &amp; freight trains today
                  </div>
                </div>
              </div>
            )}
          </div>
        </ParallaxLayer>

        <ParallaxLayer depth={1.08}>
          <CenteredEditorialHeader
            kicker="Extraordinary Scale"
            title={frame < 495 ? "50,000 Tonnes & 6.5M Rivets" : "A Living UNESCO Landmark"}
            highlightText={frame < 495 ? "6.5M Rivets" : "UNESCO Landmark"}
            accentColor={frame < 495 ? STUDIO_THEME.colors.amberGold : "#34d399"}
          />
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};

/**
 * Scene 5: Plain Logic YouTube Outro End-Screen (57.7s -> 67.5s)
 * synced to "like and subscribe, and watch this video..."
 */
export const YoutubeOutroScene: React.FC<{ duration: number }> = ({
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const subscribePop = spring({
    frame: frame - 18,
    fps,
    config: { damping: 14, stiffness: 120 },
  });
  const nextVideoPop = spring({
    frame: frame - 115,
    fps,
    config: { damping: 15, stiffness: 110 },
  });

  return (
    <SceneTransitionShell durationInFrames={duration} fadeInFrames={16} fadeOutFrames={20}>
      <CameraStage
        keyframes={[
          { frame: 0, x: 0, y: 8, zoom: 1.0 },
          { frame: duration, x: 0, y: -8, zoom: 1.05 },
        ]}
      >
        <ParallaxLayer depth={0.25} baseScale={1.08}>
          <svg width="1920" height="1080" viewBox="0 0 1920 1080" fill="none">
            <StudioSvgDefs prefix="ft5" />
            <rect width="1920" height="1080" fill="#071121" />
            <rect width="1920" height="1080" fill="url(#ft5-grid)" />
            <circle cx="520" cy="460" r="340" fill="#38bdf8" opacity="0.08" />
            <circle cx="1380" cy="460" r="360" fill="#fbbf24" opacity="0.08" />
          </svg>
        </ParallaxLayer>

        <ParallaxLayer depth={1.0}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              paddingBottom: 90,
            }}
          >
            <div
              style={{
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: "0.26em",
                color: "#38bdf8",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              Thanks for Watching
            </div>
            <div
              style={{
                fontSize: 78,
                fontWeight: 900,
                color: "#ffffff",
                letterSpacing: "-0.03em",
              }}
            >
              PLAIN LOGIC
            </div>

            <div
              style={{
                display: "flex",
                gap: 36,
                marginTop: 48,
                alignItems: "center",
              }}
            >
              {/* Like & Subscribe Pill */}
              <div
                style={{
                  opacity: subscribePop,
                  transform: `scale(${0.9 + 0.1 * subscribePop})`,
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  background: "linear-gradient(135deg, #dc2626 0%, #ef4444 100%)",
                  borderRadius: 24,
                  padding: "28px 46px",
                  boxShadow: "0 20px 50px rgba(220, 38, 38, 0.45)",
                }}
              >
                <div style={{ fontSize: 34, fontWeight: 900, color: "#ffffff" }}>
                  👍 LIKE &amp; SUBSCRIBE
                </div>
              </div>

              {/* Next Video End-Screen Card */}
              <div
                style={{
                  opacity: nextVideoPop,
                  transform: `translateX(${(1 - nextVideoPop) * 36}px)`,
                  width: 560,
                  background: STUDIO_THEME.colors.slateCard,
                  border: "2.5px solid #fbbf24",
                  borderRadius: 24,
                  padding: "26px 34px",
                  boxShadow: "0 20px 50px rgba(2, 6, 23, 0.65)",
                }}
              >
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: "0.18em",
                    color: "#fbbf24",
                    textTransform: "uppercase",
                  }}
                >
                  Watch Next →
                </div>
                <div
                  style={{
                    fontSize: 30,
                    fontWeight: 900,
                    color: "#ffffff",
                    marginTop: 6,
                    lineHeight: 1.2,
                  }}
                >
                  Different Types of Bridges &amp; How They Work
                </div>
              </div>
            </div>
          </div>
        </ParallaxLayer>
      </CameraStage>
    </SceneTransitionShell>
  );
};
