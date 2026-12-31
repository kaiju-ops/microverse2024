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
     end:   "+=2600"   -> unlock after 2600px of scrolling
   ========================================================================== */

export const DESKTOP = {
  nameAndSpecs: 2600, // flavor name -> product slides to center -> specs
  sizeAndPuffs: 1000, // "Small size. Big puffs."
  airflow: 1500,      // airflow -> packaging -> "Available now"
  smoothing: 2,       // seconds the animation takes to catch up with the scroll
};

export const MOBILE = {
  pixelsPerBeat: 380, // the whole page is one timeline; higher = slower
  smoothing: 0.5,
};

// How the product finishes on the specs screen. It always lands dead center.
export const PRODUCT = {
  desktop: { rotate: 12, maxWidth: 0.5, maxHeight: 0.82 }, // share of the screen
  mobile: { rotate: 12, maxWidth: 1.05, maxHeight: 0.72 },
};
