import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {colors} from "./theme";

// Latar putih dengan dua cahaya gradien yang bergerak pelan sepanjang video.
export const Backdrop: React.FC = () => {
  const f = useCurrentFrame();
  const blob = (x: number, y: number, size: number, color: string, opacity: number) => (
    <div
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        borderRadius: "50%",
        background: color,
        opacity,
        filter: "blur(160px)",
      }}
    />
  );
  return (
    <AbsoluteFill style={{background: colors.white}}>
      {blob(300 + Math.sin(f / 140) * 160, 900 + Math.cos(f / 170) * 60, 800, colors.teal, 0.16)}
      {blob(1650 + Math.cos(f / 120) * 140, 160 + Math.sin(f / 150) * 80, 700, colors.orange, 0.14)}
    </AbsoluteFill>
  );
};
