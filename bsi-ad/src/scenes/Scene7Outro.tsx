import React from "react";
import {AbsoluteFill, Img, staticFile} from "remotion";
import {useSceneFrame} from "../Scene";
import {smooth} from "../motion";
import {config} from "../config";
import {colors} from "../theme";
import {fontFamily} from "../fonts";

// 46-50 detik: orb gradien membesar, logo, tagline, dan keterangan OJK.
export const Scene7Outro: React.FC = () => {
  const f = useSceneFrame();
  const orb = smooth(f, 0);
  const logo = smooth(f, 10);
  const tag = smooth(f, 30);
  const note = smooth(f, 55);

  return (
    <AbsoluteFill style={{fontFamily, alignItems: "center", justifyContent: "center"}}>
      <div
        style={{
          position: "absolute",
          width: 1300,
          height: 1300,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.orange} 0%, ${colors.teal} 50%, transparent 70%)`,
          opacity: 0.4,
          filter: "blur(60px)",
          transform: `scale(${0.3 + orb * 0.7})`,
        }}
      />
      <div style={{opacity: logo, transform: `translateY(${(1 - logo) * 40}px)`}}>
        {config.logo ? (
          <Img src={staticFile(config.logo)} style={{height: 220}} />
        ) : (
          <div style={{fontSize: 260, fontWeight: 800, letterSpacing: -10, color: colors.ink}}>
            {config.brand}
          </div>
        )}
      </div>
      <div
        style={{
          fontSize: 76,
          fontWeight: 800,
          letterSpacing: -2,
          color: colors.ink,
          opacity: tag,
          transform: `translateY(${(1 - tag) * 30}px)`,
        }}
      >
        {config.tagline}
      </div>
      <div style={{fontSize: 34, fontWeight: 600, color: "#4C605E", marginTop: 40, opacity: note}}>
        {config.disclaimer}
      </div>
    </AbsoluteFill>
  );
};
