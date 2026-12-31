/* ==========================================================================
   FLAVOR PAGE SETTINGS: tune scrolling from here
   ==========================================================================
   Pinned length = how many pixels you scroll while a section stays locked.
     bigger number  -> section stays longer, animation plays slower
     smaller number -> section passes sooner, animation plays faster
   GSAP spreads the whole timeline across that distance, so "duration" inside a
   timeline is only a SHARE of the scroll, not seconds. In a timeline that adds
   up to 10, a step with duration 2 uses 20% of the scroll.

   ScrollTrigger start / end, in plain words:
     start: "top top"  -> lock when the section's top reaches the screen's top
     end:   "+=3800"   -> unlock after 3800px of scrolling
   ========================================================================== */

// How strongly image and text move against each other in every scene.
//   0 = simple fades   0.5 = subtle   1 = strong   1.5 = dramatic
export const INTERACTION = {
  strength: 1,
};

// Rhythm of every scene, in beats
export const PACING = {
  paragraph: 0.95, // gap between one paragraph fading in and the next
  pause: 0.7,      // how long the finished section rests before the bar leads on
};

export const DESKTOP = {
  nameAndSpecs: 3800, // flavor name -> bar moves to center -> specs, one by one
  sizeAndPuffs: 1500, // "Small size. Big puffs."
  airflow: 3600,      // airflow -> packaging -> "Available now"
  smoothing: 1,       // seconds the animation takes to catch up with the scroll
};

export const MOBILE = {
  pixelsPerBeat: 330, // the whole page is one timeline; higher = slower
  smoothing: 0.5,
};

// How the product finishes on the specs screen. It always lands dead center.
export const PRODUCT = {
  desktop: { rotate: 12, maxWidth: 0.5, maxHeight: 0.82 }, // share of the screen
  mobile: { rotate: 12, maxWidth: 1.05, maxHeight: 0.72 },
};
