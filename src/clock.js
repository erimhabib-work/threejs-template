// The one clock. State is { beat, t }: the current beat and its progress from 0 to 1.
// Everything drawn is a pure function of this state, and only tick() reads wall-clock time.
// That is what makes deep links (?beat=3&t=0.5) and frame-exact screenshot checks possible.

export function createClock(beats, { reducedMotion = false } = {}) {
  const state = { beat: 0, t: 1, idle: 0 };

  function clampBeat(n) {
    return Math.max(0, Math.min(beats.length - 1, n));
  }

  return {
    state,
    // Advance by dt seconds of wall time. The only place time enters.
    tick(dt) {
      const dur = beats[state.beat].dur ?? 1.2;
      if (state.t < 1) state.t = reducedMotion ? 1 : Math.min(1, state.t + dt / dur);
      else state.idle += dt;
    },
    // Move to beat n. A press during a move completes the move first.
    go(n) {
      if (state.t < 1) {
        state.t = 1;
        return;
      }
      const next = clampBeat(n);
      if (next === state.beat) return;
      state.beat = next;
      state.t = reducedMotion ? 1 : 0;
      state.idle = 0;
    },
    // Set any moment directly (deep links and checks).
    set(beat, t = 1) {
      state.beat = clampBeat(beat);
      state.t = Math.max(0, Math.min(1, t));
      state.idle = 0;
    },
  };
}

// Analytic easing curves. Keep motion reproducible from the clock: no springs that integrate over frames.
export const ease = {
  inOutCubic: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  outCubic: (x) => 1 - Math.pow(1 - x, 3),
  // Overshoot then settle: anticipation and follow-through without a physics step.
  outBack: (x, s = 1.70158) => 1 + (s + 1) * Math.pow(x - 1, 3) + s * Math.pow(x - 1, 2),
};
