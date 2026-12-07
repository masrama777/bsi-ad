import React from "react";
import {AbsoluteFill, interpolateColors, spring, useVideoConfig} from "remotion";
import {useSceneFrame} from "../Scene";
import {smooth} from "../motion";
import {FPS, colors} from "../theme";
import {fontFamily} from "../fonts";

// 0-5 detik: titik-titik naik dari bawah membentuk bukit, teks muncul di atasnya.
export const Scene1Dots: React.FC = () => {
  const f = useSceneFrame();
  const {width, height} = useVideoConfig();
  const gap = 40;
  const cols = Math.ceil(width / gap) + 1;
  const rows = Math.ceil(height / gap) + 1;

  const dots: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const top = 17 + 2 * Math.sin(c * 0.22 + 1) + 1.5 * Math.sin(c * 0.09 + 2.5);
      if (r < top) continue;
      const delay = (rows - r) * 2.2 + c * 0.5;
      const s = spring({frame: f - delay, fps: FPS, config: {damping: 14, stiffness: 120}});
      if (s <= 0.001) continue;
      const pulse = 1 + 0.25 * Math.sin(f * 0.08 + c * 0.3 + r * 0.2);
      dots.push(
        <circle
          key={`${r}-${c}`}
          cx={c * gap}
          cy={r * gap}
          r={7 * s * pulse}
          fill={interpolateColors(c / cols, [0, 0.5, 1], [colors.teal, colors.green, colors.orange])}
          opacity={0.9}
        />,
      );
    }
  }

  const words = ["Keuangan", "yang tenang."];

  return (
    <AbsoluteFill>
      <svg width={width} height={height} style={{position: "absolute"}}>
        {dots}
      </svg>
      <AbsoluteFill style={{alignItems: "center", paddingTop: 120, fontFamily}}>
        {words.map((w, i) => {
          const s = smooth(f, 10 + i * 10);
          return (
            <div
              key={w}
              style={{
                fontSize: 190,
                fontWeight: 800,
                letterSpacing: -5,
                lineHeight: 1.02,
                color: colors.ink,
                opacity: s,
                transform: `translateY(${(1 - s) * 70}px)`,
                filter: `blur(${(1 - s) * 14}px)`,
              }}
            >
              {w}
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
