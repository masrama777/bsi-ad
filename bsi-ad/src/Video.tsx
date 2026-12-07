import React from "react";
import {AbsoluteFill, Audio, interpolate, staticFile, useVideoConfig} from "remotion";
import {Backdrop} from "./Backdrop";
import {Scene} from "./Scene";
import {config} from "./config";
import {FPS} from "./theme";
import {Scene1Dots} from "./scenes/Scene1Dots";
import {Scene2List} from "./scenes/Scene2List";
import {Scene3Phone} from "./scenes/Scene3Phone";
import {Scene4Map} from "./scenes/Scene4Map";
import {Scene5Montage} from "./scenes/Scene5Montage";
import {Scene6Values} from "./scenes/Scene6Values";
import {Scene7Outro} from "./scenes/Scene7Outro";

// Durasi tiap adegan dalam detik. Total = 50 detik.
const seconds = [5, 7, 10, 8, 10, 6, 4];
const scenes = [Scene1Dots, Scene2List, Scene3Phone, Scene4Map, Scene5Montage, Scene6Values, Scene7Outro];

export const TOTAL_FRAMES = seconds.reduce((a, s) => a + s, 0) * FPS;

export const Video: React.FC = () => {
  const {durationInFrames} = useVideoConfig();
  let cursor = 0;

  return (
    <AbsoluteFill>
      <Backdrop />
      {scenes.map((Comp, i) => {
        const start = cursor;
        cursor += seconds[i] * FPS;
        return (
          <Scene key={i} start={start} end={cursor}>
            <Comp />
          </Scene>
        );
      })}
      {config.music && (
        <Audio
          src={staticFile(config.music)}
          volume={(f) =>
            interpolate(f, [0, 30, durationInFrames - 45, durationInFrames], [0, 0.8, 0.8, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      )}
    </AbsoluteFill>
  );
};
