import React from "react";
import {AbsoluteFill} from "remotion";
import {useSceneFrame} from "../Scene";
import {smooth} from "../motion";
import {config} from "../config";
import {colors} from "../theme";
import {fontFamily} from "../fonts";

const PhoneScreen: React.FC<{active: number}> = ({active}) => (
  <div style={{width: "100%", height: "100%", background: colors.white, fontFamily}}>
    <div
      style={{
        height: 270,
        background: `linear-gradient(135deg, ${colors.teal}, ${colors.green})`,
        padding: "70px 36px 0",
        color: colors.white,
      }}
    >
      <div style={{fontSize: 26, fontWeight: 600, opacity: 0.85}}>Aplikasi {config.brand}</div>
      <div style={{fontSize: 44, fontWeight: 800, marginTop: 10, letterSpacing: -1}}>
        Assalamualaikum
      </div>
    </div>
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 20,
        padding: 28,
        marginTop: -46,
      }}
    >
      {config.features.map((ft, i) => {
        const on = i === active;
        return (
          <div
            key={ft.title}
            style={{
              height: 170,
              borderRadius: 30,
              padding: 22,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              background: on ? colors.orange : colors.white,
              color: on ? colors.white : colors.ink,
              boxShadow: "0 12px 30px rgba(13,31,30,0.12)",
            }}
          >
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 16,
                background: on ? "rgba(255,255,255,0.35)" : colors.mist,
              }}
            />
            <div style={{fontSize: 30, fontWeight: 800}}>{ft.title}</div>
          </div>
        );
      })}
    </div>
    <div style={{padding: "10px 28px", display: "flex", flexDirection: "column", gap: 16}}>
      {[0.9, 0.7, 0.8].map((w, i) => (
        <div
          key={i}
          style={{height: 34, width: `${w * 100}%`, borderRadius: 17, background: colors.mist}}
        />
      ))}
    </div>
  </div>
);

// 12-22 detik: ponsel melayang dengan cahaya gradien, kartu fitur muncul bergantian.
export const Scene3Phone: React.FC = () => {
  const f = useSceneFrame();
  const enter = smooth(f, 0);
  const starts = config.features.map((_, i) => 50 + i * 55);
  const active = starts.reduce((a, s, i) => (f >= s ? i : a), 0);
  const float = Math.sin(f / 22) * 14;

  return (
    <AbsoluteFill style={{fontFamily}}>
      <div
        style={{
          position: "absolute",
          left: 640 - 380,
          top: 540 - 380,
          width: 760,
          height: 760,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${colors.orange} 0%, ${colors.teal} 55%, transparent 72%)`,
          opacity: 0.45 * enter,
          filter: "blur(70px)",
          transform: `scale(${0.6 + enter * 0.4 + Math.sin(f / 40) * 0.04})`,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 640 - 215,
          top: 540 - 440,
          width: 430,
          height: 880,
          borderRadius: 70,
          border: `12px solid ${colors.ink}`,
          overflow: "hidden",
          background: colors.white,
          boxShadow: "0 40px 90px rgba(13,31,30,0.28)",
          transform: `translateY(${(1 - enter) * 360 + float}px) rotate(${(1 - enter) * -8}deg)`,
        }}
      >
        <PhoneScreen active={active} />
      </div>

      {config.features.map((ft, i) => {
        const s = smooth(f, starts[i]);
        const on = i === active;
        return (
          <div
            key={ft.title}
            style={{
              position: "absolute",
              left: 1020,
              top: 190 + i * 195,
              width: 760,
              height: 150,
              borderRadius: 40,
              padding: "0 44px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              background: colors.white,
              border: `3px solid ${on ? colors.orange : "rgba(0,161,155,0.22)"}`,
              boxShadow: on ? "0 24px 60px rgba(245,158,44,0.28)" : "none",
              opacity: s * (on ? 1 : 0.55),
              transform: `translateX(${(1 - s) * 140}px)`,
            }}
          >
            <div style={{fontSize: 46, fontWeight: 800, color: colors.ink, letterSpacing: -1}}>
              {ft.title}
            </div>
            <div style={{fontSize: 28, fontWeight: 400, color: "#4C605E", marginTop: 6}}>
              {ft.desc}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
