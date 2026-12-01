// The presenter's path: one entry per key press. Replace these with the piece's own beats.
// Each beat names its camera at rest; the move INTO a beat runs from the previous beat's camera over `dur` seconds.
// Keep every on-screen string in a separate content file, not here.

export const BEATS = [
  { name: 'wide', dur: 1.4, cam: { pos: [0, 2.2, 9], look: [0, 0.6, 0] } },
  { name: 'close', dur: 1.6, cam: { pos: [2.4, 1.2, 3.4], look: [0, 0.8, 0] } },
  { name: 'low', dur: 1.8, cam: { pos: [-3.2, 0.35, 4.2], look: [0, 1, 0] } },
];
