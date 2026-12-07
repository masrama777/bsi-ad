import React, {useMemo} from "react";
import {AbsoluteFill, interpolate} from "remotion";
import {useSceneFrame} from "../Scene";
import {smooth} from "../motion";
import {config} from "../config";
import {colors} from "../theme";
import {fontFamily} from "../fonts";

// Peta titik Indonesia dibuat dari elips kasar tiap pulau (cx, cy dalam bujur/lintang, a/b dalam derajat, rot dalam derajat).
const islands = [
  {cx: 100.8, cy: -0.2, a: 7.7, b: 1.6, rot: -47}, // Sumatra
  {cx: 109.8, cy: -7.4, a: 4.8, b: 0.9, rot: -11}, // Jawa
  {cx: 114, cy: 0.5, a: 4.8, b: 3.8, rot: 0}, // Kalimantan
  {cx: 124.5, cy: 1.0, a: 2.2, b: 0.7, rot: 15}, // Sulawesi utara
  {cx: 121, cy: -1.5, a: 1.2, b: 2.0, rot: 0}, // Sulawesi tengah
  {cx: 120, cy: -4, a: 1.0, b: 1.8, rot: 0}, // Sulawesi selatan
  {cx: 138, cy: -4.2, a: 5.5, b: 2.3, rot: -8}, // Papua
  {cx: 139.5, cy: -7.5, a: 1.8, b: 1.8, rot: 0}, // Papua selatan
  {cx: 120, cy: -9, a: 5.2, b: 0.6, rot: -5}, // Bali sampai Timor
  {cx: 128, cy: 0.7, a: 1.0, b: 1.4, rot: 0}, // Halmahera
  {cx: 129.5, cy: -3, a: 1.8, b: 0.6, rot: 0}, // Seram
];

const cities = [
  {name: "Banda Aceh", lon: 95.32, lat: 5.55, label: true},
  {name: "Medan", lon: 98.67, lat: 3.59, label: false},
  {name: "Jakarta", lon: 106.85, lat: -6.2, label: true},
  {name: "Surabaya", lon: 112.75, lat: -7.25, label: false},
  {name: "Pontianak", lon: 109.33, lat: -0.03, label: false},
  {name: "Makassar", lon: 119.41, lat: -5.15, label: true},
  {name: "Manado", lon: 124.84, lat: 1.49, label: false},
  {name: "Jayapura", lon: 140.7, lat: -2.53, label: true},
  {name: "Merauke", lon: 140.4, lat: -8.5, label: true},
];

const LON0 = 94.5;
const LON1 = 141.5;
const LAT0 = 5.8;
const LAT1 = -10.2;
const MAP_W = 1500;
const MAP_H = (MAP_W * (LAT0 - LAT1)) / (LON1 - LON0);
const OFFSET_X = (1920 - MAP_W) / 2;
const OFFSET_Y = 400;

const px = (lon: number) => ((lon - LON0) / (LON1 - LON0)) * MAP_W;
const py = (lat: number) => ((LAT0 - lat) / (LAT0 - LAT1)) * MAP_H;

const inside = (lon: number, lat: number) =>
  islands.some((o) => {
    const rad = (o.rot * Math.PI) / 180;
    const dx = lon - o.cx;
    const dy = lat - o.cy;
    const u = dx * Math.cos(rad) + dy * Math.sin(rad);
    const v = -dx * Math.sin(rad) + dy * Math.cos(rad);
    return (u / o.a) ** 2 + (v / o.b) ** 2 <= 1;
  });

// 22-30 detik: peta titik Indonesia menyala dari barat ke timur.
export const Scene4Map: React.FC = () => {
  const f = useSceneFrame();

  const points = useMemo(() => {
    const out: {x: number; y: number}[] = [];
    const step = 0.8;
    for (let lon = LON0; lon <= LON1; lon += step) {
      for (let lat = LAT1; lat <= LAT0; lat += step) {
        if (inside(lon, lat)) out.push({x: px(lon), y: py(lat)});
      }
    }
    return out;
  }, []);

  const title = smooth(f, 0);
  const stat = config.stat;
  const counter = stat.value === null ? null : Math.round(stat.value * smooth(f, 120));

  return (
    <AbsoluteFill style={{fontFamily}}>
      <div
        style={{
          position: "absolute",
          top: 120,
          width: "100%",
          textAlign: "center",
          fontSize: 96,
          fontWeight: 800,
          letterSpacing: -3,
          color: colors.ink,
          opacity: title,
          transform: `translateY(${(1 - title) * 40}px)`,
        }}
      >
        Dari Sabang sampai Merauke
      </div>

      <svg
        width={MAP_W}
        height={MAP_H}
        style={{position: "absolute", left: OFFSET_X, top: OFFSET_Y, overflow: "visible"}}
      >
        {points.map((p, i) => {
          const s = smooth(f, 10 + (p.x / MAP_W) * 70);
          return (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={7 * s}
              fill={colors.teal}
              opacity={interpolate(p.x / MAP_W, [0, 1], [0.85, 0.5])}
            />
          );
        })}

        {cities.map((c, i) => {
          const start = 40 + (px(c.lon) / MAP_W) * 80;
          const s = smooth(f, start);
          const ring = ((f - start) % 60) / 60;
          const x = px(c.lon);
          const y = py(c.lat);
          return (
            <g key={c.name} opacity={s}>
              <circle cx={x} cy={y} r={10 + ring * 34} fill="none" stroke={colors.orange} strokeWidth={3} opacity={1 - ring} />
              <circle cx={x} cy={y} r={11} fill={colors.orange} />
              {c.label && (
                <text
                  x={x}
                  y={y - 30}
                  textAnchor="middle"
                  fontFamily={fontFamily}
                  fontWeight={800}
                  fontSize={30}
                  fill={colors.ink}
                >
                  {c.name}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {counter !== null && (
        <div
          style={{
            position: "absolute",
            bottom: 70,
            width: "100%",
            textAlign: "center",
            fontSize: 64,
            fontWeight: 800,
            color: colors.teal,
            opacity: smooth(f, 120),
          }}
        >
          {counter.toLocaleString("id-ID")}
          {stat.suffix} <span style={{color: colors.ink, fontWeight: 600}}>{stat.label}</span>
        </div>
      )}
    </AbsoluteFill>
  );
};
