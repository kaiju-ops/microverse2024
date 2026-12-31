// Dual
import { gsap, responsive, scene, exists } from "./site.js";

responsive((mobile) => {
  const scrub = mobile ? 0.6 : 3;

  scene("#dual-sec-1", { pin: true, scrub: mobile ? 0.6 : 1.2, end: "+=100%" }, (tl) => {
    tl.from(".dual-arcade-container", { scale: mobile ? 1.4 : 1.8, duration: 1 }, 0);
    tl.to(".dual-arcade-container", { y: mobile ? -40 : -100, duration: 1 }, 0);
  });

  gsap.utils.toArray(".dual-battery .row").forEach((row) => {
    gsap.from(row, {
      opacity: 0, y: mobile ? 60 : 120,
      scrollTrigger: { trigger: row, start: "top 90%", end: "top 55%", scrub: mobile ? 0.5 : 2 },
    });
  });

  // One scene per flavor pair: device -> blister pack -> flavor board -> closing shot
  [3, 4, 5, 6, 7, 8].forEach((n) => {
    const s = `.dual-${n}`;
    const extraShots = exists(`${s}-fb`);

    scene(`#dual-sec-${n}`, {
      pin: true, scrub,
      end: mobile ? (extraShots ? "+=1800" : "+=1200") : "+=3000",
    }, (tl) => {
      const ground = `#dual-sec-${n} .dual-ground`;
      tl.from(`#dual-sec-${n}`, { opacity: 0, duration: 1 });
      tl.from(s, { opacity: 0, duration: 1 }, "<");
      tl.from(ground, { y: 100, duration: 2 }, "<");
      tl.to(`${s}-bar`, { y: 100, opacity: 0, duration: 2 }, "+=1");
      tl.from(`${s}-blister`, { y: 100, opacity: 0, duration: 2 });
      tl.to(`${s}-blister`, { duration: 1 });
      if (extraShots) {
        tl.to(ground, { y: 220, opacity: 0, duration: 1 });
        tl.to(`${s}-blister`, { opacity: 0, duration: 1 }, "<");
        tl.from(`${s}-fb`, { opacity: 0, duration: 1 });
        tl.to(`${s}-fb`, { opacity: 0, duration: 1 }, "+=1");
        tl.from(`${s}-ca`, { opacity: 0, duration: 1 });
        tl.to(`${s}-ca`, { duration: 1 });
      }
    });
  });
});
