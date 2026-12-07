import React, {createContext, useContext} from "react";
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame} from "remotion";

// Tiap adegan masuk dengan cross-dissolve selama OVERLAP frame di atas adegan sebelumnya.
export const OVERLAP = 12;

const LeadContext = createContext(0);

// Frame lokal adegan, dihitung setelah fase dissolve selesai.
export const useSceneFrame = () => useCurrentFrame() - useContext(LeadContext);

const Fade: React.FC<{lead: number; children: React.ReactNode}> = ({lead, children}) => {
  const frame = useCurrentFrame();
  const opacity = lead
    ? interpolate(frame, [0, lead], [0, 1], {extrapolateRight: "clamp"})
    : 1;
  return <AbsoluteFill style={{opacity}}>{children}</AbsoluteFill>;
};

export const Scene: React.FC<{start: number; end: number; children: React.ReactNode}> = ({
  start,
  end,
  children,
}) => {
  const lead = start === 0 ? 0 : OVERLAP;
  return (
    <Sequence from={start - lead} durationInFrames={end - start + lead} layout="none">
      <LeadContext.Provider value={lead}>
        <Fade lead={lead}>{children}</Fade>
      </LeadContext.Provider>
    </Sequence>
  );
};
