// Live Resin
import { gsap, responsive, scene, float } from "./site.js";

float(".lr-a");
float(".lr-b");

responsive((mobile) => {
  if (mobile) {
    // Long stacked text: reveal each block as it arrives
    gsap.utils.toArray(".block-lr, .panda-flex").forEach((el) => {
      gsap.from(el, {
        opacity: 0, y: 60,
        scrollTrigger: { trigger: el, start: "top 90%", end: "top 60%", scrub: 0.5 },
      });
    });
  } else {
    scene("#liveresin-block", { scrub: 2, start: "top center", end: "bottom 100%" }, (tl) => {
      tl.from("#liveresin-block", { opacity: 0 }, 0);
      tl.from(".block-lr", { opacity: 0, y: 100, stagger: 0.2 }, 0);
    });
  }

  scene("#live-flavors", { scrub: mobile ? 1 : 1.6, start: "top 35%", end: "bottom 100%" }, (tl) => {
    if (!mobile) tl.from("#panda-block", { opacity: 0 }, 0);
    tl.fromTo(".orbs", { opacity: 0, x: 150 }, { opacity: 1, x: 60, stagger: 0.5, ease: "power3.inOut", duration: 4 }, 0);
  });
});
