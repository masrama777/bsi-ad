import React from "react";
import {AbsoluteFill, OffthreadVideo, interpolate, staticFile} from "remotion";
import {useSceneFrame} from "../Scene";
import {smooth, stepper} from "../motion";
import {config} from "../config";
import {colors} from "../theme";
import {fontFamily} from "../fonts";

const CARD_W = 1000;
const CARD_H = 562;
const gradients = [
  [colors.teal, colors.green],
  [colors.green, colors.orange],
  [colors.orange, colors.teal],
];

// 30-40 detik: tiga klip di kartu bersudut bulat bergeser seperti carousel.
export const Scene5Montage: React.FC = () => {
  const f = useSceneFrame();
  const pos = stepper(f, [100, 200]);
  const intro = smooth(f, 0);

  return (
    <AbsoluteFill style={{fontFamily}}>
      {config.footage.map((src, i) => {
        const d = i - pos;
        const ad = Math.min(Math.abs(d), 1);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 960 - CARD_W / 2 + d * 1120,
              top: 130,
              width: CARD_W,
              height: CARD_H,
              borderRadius: 48,
              overflow: "hidden",
              background: `linear-gradient(135deg, ${gradients[i][0]}, ${gradients[i][1]})`,
              boxShadow: "0 40px 80px rgba(13,31,30,0.22)",
              opacity: intro * (1 - ad * 0.5),
              transform: `scale(${1 - ad * 0.16})`,
            }}
          >
            {src ? (
              <OffthreadVideo
                src={staticFile(src)}
                muted
                style={{width: "100%", height: "100%", objectFit: "cover"}}
              />
            ) : (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 44,
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.9)",
                }}
              >
                Klip {i + 1}: taruh footage di sini
              </div>
            )}
          </div>
        );
      })}

      {config.captions.map((text, i) => {
        const d = Math.abs(i - pos);
        return (
          <div
            key={text}
            style={{
              position: "absolute",
              top: 790,
              width: "100%",
              textAlign: "center",
              fontSize: 78,
              fontWeight: 800,
              letterSpacing: -2,
              color: colors.ink,
              opacity: interpolate(d, [0, 0.6], [1, 0], {extrapolateRight: "clamp"}) * intro,
              transform: `translateY(${Math.min(d, 1) * 30}px)`,
              filter: `blur(${Math.min(d, 1) * 10}px)`,
            }}
          >
            {text}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
