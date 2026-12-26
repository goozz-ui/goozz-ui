/* How finely the picture is drawn, from the frame rate. No three.js here, so it can be tested alone. */
export type Sharp = { scale: number; slow: number; spare: number; /** looks to wait before trying a finer picture again; it doubles with every retreat */ hold: number; wait: number };
export const sharp = (): Sharp => ({ scale: 1, slow: 0, spare: 0, hold: 0, wait: 12 });

/** One look, every 1.5 s. Slow frames cost sharpness; when the frames come easily again it is given back, up to `top`. */
export function pace(s: Sharp, fps: number, top: number) {
  s.hold = Math.max(0, s.hold - 1); s.slow = fps < 42 ? s.slow + 1 : 0; s.spare = fps > 57 ? s.spare + 1 : 0;
  const back = (to: number) => { s.scale = to; s.slow = s.spare = 0; s.hold = s.wait; s.wait = Math.min(s.wait * 2, 200); };
  if (s.scale > 1 && fps < 52) back(Math.max(1, s.scale / 1.16)); else if (s.slow >= 2 && s.scale > 0.55) back(Math.max(0.55, s.scale * 0.85));
  else if (s.spare > 2 && !s.hold && s.scale < top) { s.scale = Math.min(top, s.scale * 1.16); s.spare = 0; }
}
