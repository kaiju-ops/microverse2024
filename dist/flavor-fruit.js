/* ==========================================================================
   FLOATING FRUIT: a few out-of-focus close-ups that pass the camera
   ==========================================================================
   Each flavor uses three pictures from the dist folder:
     fruit-<page>-1.webp, fruit-<page>-2.webp, fruit-<page>-3.webp
   A new flavor only needs its own three, already blurred, about 300 x 300.

   Every line below is one moment:
     during  the scene it belongs to: specs, puffs, airflow, packs, available
             (Blue Hawaiian Punch: specs, artwork, video)
     at      when it starts, in beats after that scene begins. Negative = while
             the scene before it is leaving
     lasts   how long it is on its way. Shorter = faster
     fruit   which of the three pictures
     size    share of the screen's shorter side. Bigger = closer to the camera
     from/to center of the fruit: [across, down]. 0 = left or top edge of the
             screen, 1 = right or bottom edge. Beyond that is off screen
     spin    degrees it turns on the way
   Remove a line to remove that moment. Keep them where there is open space. */

export const FRUIT = {
  on: true,   // false removes all of it
  size: 1,    // 0.8 = all smaller, 1.2 = all closer
  mouse: 1,   // desktop: how much the fruit shifts with the mouse. 0 = off

  phone: [
    { during: "specs",     at: 0.2,  lasts: 1.5, fruit: 1, size: 1.00, from: [1.06, 1.35],  to: [1.10, -0.35], spin: -40 },
    { during: "puffs",     at: -0.4, lasts: 1.6, fruit: 2, size: 1.15, from: [-0.06, 1.40], to: [0.00, -0.40], spin: 45 },
    { during: "airflow",   at: -0.4, lasts: 1.6, fruit: 3, size: 1.10, from: [1.04, 1.40],  to: [1.00, -0.40], spin: -50 },
    { during: "packs",     at: 1.1,  lasts: 2.2, fruit: 1, size: 0.80, from: [-0.10, 1.30], to: [-0.04, -0.30], spin: 40 },
    { during: "available", at: 0.5,  lasts: 1.6, fruit: 2, size: 1.00, from: [0.92, 1.40],  to: [0.98, 0.90], spin: -25 },
    // Blue Hawaiian Punch
    { during: "artwork",   at: -0.4, lasts: 1.6, fruit: 2, size: 1.10, from: [-0.06, 1.40], to: [0.00, -0.40], spin: 45 },
    { during: "video",     at: -0.5, lasts: 1.6, fruit: 1, size: 1.15, from: [1.04, 1.40],  to: [1.00, -0.40], spin: -50 },
  ],

  desktop: [
    { during: "puffs",     at: 0,    lasts: 1.4, fruit: 2, size: 0.95, from: [0.12, 1.50],  to: [0.06, -0.50], spin: 45 },
    { during: "airflow",   at: 0,    lasts: 1.3, fruit: 3, size: 1.00, from: [0.94, 1.55],  to: [0.90, -0.55], spin: -50 },
    { during: "packs",     at: 0.3,  lasts: 2.6, fruit: 1, size: 0.80, from: [0.10, 1.45],  to: [0.15, -0.45], spin: 40 },
    { during: "packs",     at: 1.9,  lasts: 2.4, fruit: 2, size: 0.95, from: [0.92, 1.50],  to: [0.87, -0.50], spin: -45 },
    { during: "available", at: 0.5,  lasts: 1.6, fruit: 3, size: 0.90, from: [0.05, 1.50],  to: [0.09, 0.98], spin: 25 },
    // Blue Hawaiian Punch
    { during: "artwork",   at: 0,    lasts: 1.4, fruit: 2, size: 0.90, from: [0.12, 1.50],  to: [0.06, -0.50], spin: 45 },
  ],
};
