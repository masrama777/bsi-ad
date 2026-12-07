import React from "react";
import {AbsoluteFill, interpolateColors} from "remotion";
import {useSceneFrame} from "../Scene";
import {smooth} from "../motion";
import {colors} from "../theme";
import {fontFamily} from "../fonts";

const lines = ["Transparan.", "Mudah.", "Sesuai prinsip syariah."];
const starts = [15, 65, 115];
const ys = [250, 480, 710];

// 40-46 detik: tiga nilai muncul berurutan, yang baru hitam, yang lama memudar.
export const Scene6Values: React.FC = () => {
  const f = useSceneFrame();
  const active = starts.reduce((a, s, i) => (f >= s ? i : a), 0);
  const orbY = ys[active] + 70;
  const orbMove = smooth(f, starts[active]);
  const prevY = ys[Math.max(active - 1, 0)] + 70;
  const orbPos = prevY + (orbY - prevY) * orbMove;

  return (
    <AbsoluteFill style={{fontFamily}}>
      <div
        style={{
          position: "absolute",
          left: 150,
          top: orbPos - 30,
          width: 60,
          height: 60,
          borderRadius: "50%",
          background: `radial-gradient(circle at 30% 30%, ${colors.orange}, ${colors.teal})`,
          opacity: smooth(f, 5),
        }}
      />
      {lines.map((text, i) => {
        const s = smooth(f, starts[i]);
        const aged = i < active ? smooth(f, starts[i + 1]) : 0;
        return (
          <div
            key={text}
            style={{
              position: "absolute",
              left: 270,
              top: ys[i],
              fontSize: 140,
              fontWeight: 800,
              letterSpacing: -4,
              lineHeight: 1.1,
              color: interpolateColors(aged, [0, 1], [colors.ink, colors.grey]),
              opacity: s,
              transform: `translateY(${(1 - s) * 60}px)`,
              filter: `blur(${(1 - s) * 12}px)`,
              whiteSpace: "nowrap",
            }}
          >
            {text}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
