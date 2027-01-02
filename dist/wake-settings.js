/* ==========================================================================
   CURSOR WAKE: experiment settings. Change a number, commit, refresh.
   ========================================================================== */
export const WAKE = {
  bend: 1,      // how far the bar bends behind the cursor. 0 = off, 2 = a lot
  glow: 1,      // brightness of the soft light trail. 0 = off
  split: 1,     // red/blue color split at the bent edges. 0 = off
  size: 0.13,   // width of the trail, as a share of the screen height
  fade: 0.9,    // seconds the trail takes to settle

  // Trail colors: the bright center, then the color around it
  light: "#fff6e6",
  tint: "#ff5fa2",
};
