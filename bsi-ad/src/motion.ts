import {spring} from "remotion";
import {FPS} from "./theme";

// Gerakan halus tanpa pantulan (ease-out lembut).
export const smooth = (frame: number, delay = 0) =>
  spring({frame: frame - delay, fps: FPS, config: {damping: 200}});

// Posisi berpindah satu langkah demi satu langkah, tiap langkah dimulai di frame `starts[i]`.
export const stepper = (frame: number, starts: number[]) =>
  starts.reduce((sum, s) => sum + smooth(frame, s), 0);
