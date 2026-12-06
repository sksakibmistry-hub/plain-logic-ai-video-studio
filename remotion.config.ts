import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setChromiumOpenGlRenderer("swangle");
Config.setChromiumFlags({
  "enable-unsafe-swiftshader": true,
  "ignore-gpu-blocklist": true,
});
