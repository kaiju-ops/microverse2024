// Microbar x Phat Panda
import { gsap, responsive, scene } from "./site.js";

gsap.from(".phat1", { duration: 1.8, opacity: 0, stagger: 0.2, y: 30, ease: "sine.inOut" });

responsive((mobile) => {
  scene("#phat-panda-hero", { end: "bottom 50%" }, (tl) => {
    tl.to(".hero-title", { opacity: 0, y: mobile ? 80 : 200 });
  });

  scene("#phat-block", { pin: true, scrub: mobile ? 0.6 : 2, end: mobile ? "+=600" : "bottom +=100" }, (tl) => {
    tl.from("#phat-block", { opacity: 0 }, 0);
    tl.from(".block-lr", { opacity: 0, y: mobile ? 50 : 100, stagger: 0.2 }, 0);
  });

  scene("#lr-section-03", { pin: true, scrub: mobile ? 0.6 : 3, end: mobile ? "+=2200" : "+=3000" }, (tl) => {
    const y = mobile ? 50 : 100;
    tl.from("#lr-section-03", { opacity: 0 }, 0);
    tl.fromTo(".lr-p-3", { opacity: 0, y }, { opacity: 1, y: 0, ease: "none", duration: 2 });
    tl.to(".lr-p-3", { opacity: 0, duration: 2 }, "+=1");
    tl.to(".bg-img-2", { opacity: 0 });
    tl.from(".bg-img-3", { scale: 1.2, opacity: 0 });
    tl.from(".lr-img-1", { opacity: 0, y, duration: 2, ease: "none" });
    tl.from(".lr-img-2", { opacity: 0, y, ease: "none" });
    tl.to(".lr-img-1", { opacity: 0, y: -y, duration: 2, ease: "none" });
    tl.from(".bg-img-4", { scale: 1.2, opacity: 0 });
    tl.from(".lr-img-3", { opacity: 0, y, duration: 2, ease: "none" });
    tl.to(".lr-img-3", { opacity: 0, y: -y, duration: 2, ease: "none" });
    tl.from(".bg-img-5", { scale: 1.2, opacity: 0 });
    tl.from(".lr-img-4", { opacity: 0, y, duration: 1, ease: "none" });
    tl.to("#lr-section-03", { opacity: 0, duration: 1, ease: "none" }, "+=1");
  });
});
