import React from "react";
import { Composition } from "remotion";
import { BridgeTest } from "./compositions/BridgeTest";
import { BridgeTestV2 } from "./compositions/BridgeTestV2";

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
    </>
  );
};
