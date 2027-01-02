// Microbar x Full Spec
import { gsap, responsive, scene } from "./site.js";

gsap.from(".phat1", { duration: 1.8, opacity: 0, stagger: 0.2, y: 30, ease: "sine.inOut" });

responsive((mobile) => {
  const y = mobile ? 50 : 100;

  scene("#phat-panda-hero", { end: "bottom 50%" }, (tl) => {
    tl.to(".hero-title", { opacity: 0, y: mobile ? 80 : 200 });
  });

  scene("#fullspec-story", { pin: true, scrub: mobile ? 0.6 : 2, end: mobile ? "+=1200" : "+=1000" }, (tl) => {
    tl.from("#fullspec-story", { opacity: 0, duration: 2 });
    tl.from(".block-lr", { opacity: 0, y, stagger: 0.2, duration: 2 });
    tl.from(".block-lr-2", { opacity: 0, y, duration: 2 });
    tl.from(".block-video", { opacity: 0, duration: 2 }, "+=1");
    tl.to(".block-video", { duration: 2 });
  });

  scene("#lr-section-03", { pin: true, scrub: mobile ? 0.6 : 3, end: mobile ? "+=1200" : "+=3000" }, (tl) => {
    tl.from("#lr-section-03", { opacity: 0, duration: 2 }, 0);
    tl.from(".lr-img-2", { opacity: 0, y, ease: "none", duration: 2 });
    tl.to("#lr-section-03", { opacity: 0, ease: "none", duration: 2 }, "+=1");
  });
});
