import React from "react";
import {AbsoluteFill, interpolate, interpolateColors} from "remotion";
import {useSceneFrame} from "../Scene";
import {smooth, stepper} from "../motion";
import {colors} from "../theme";
import {fontFamily} from "../fonts";

const items = ["Menabung", "Berzakat", "Berinvestasi", "Berbagi"];

// 5-12 detik: daftar bergulir, kata aktif hitam tebal, sisanya memudar.
export const Scene2List: React.FC = () => {
  const f = useSceneFrame();
  const pos = stepper(f, [30, 85, 140]);
  const intro = smooth(f, 0);
  const centerY = 540;

  return (
    <AbsoluteFill style={{fontFamily}}>
      <div
        style={{
          position: "absolute",
          left: 270,
          top: 170,
          fontSize: 48,
          fontWeight: 600,
          color: colors.grey,
          opacity: intro,
        }}
      >
        Satu aplikasi untuk
      </div>

      <div
        style={{
          position: "absolute",
          left: 150,
          top: centerY - 30,
          width: 60,
          height: 60,
          borderRadius: "50%",
          background: `radial-gradient(circle at 30% 30%, ${colors.orange}, ${colors.teal})`,
          opacity: intro,
          transform: `scale(${intro})`,
        }}
      />

      {items.map((text, i) => {
        const d = Math.abs(i - pos);
        const dc = Math.min(d, 1);
        const y = centerY + (i - pos) * 190 - 80;
        return (
          <div
            key={text}
            style={{
              position: "absolute",
              left: 270,
              top: y,
              fontSize: 150,
              fontWeight: 800,
              letterSpacing: -4,
              lineHeight: 1.1,
              color: interpolateColors(dc, [0, 1], [colors.ink, colors.grey]),
              opacity: intro * interpolate(d, [0, 1, 2.6], [1, 0.55, 0], {extrapolateRight: "clamp"}),
              filter: `blur(${Math.min(d, 1.6) * 3}px)`,
              transform: `scale(${1 - dc * 0.08})`,
              transformOrigin: "left center",
            }}
          >
            {text}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
