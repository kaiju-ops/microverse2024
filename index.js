// Home + Mainline
import { gsap, responsive, scene } from "./site.js";

responsive((mobile) => {
  gsap.from(".wrapper", { opacity: 0, y: 100, duration: 1, delay: 2 });

  /* ---------- Home ---------- */
  scene("#micro-reel", { scrub: mobile ? 1 : 2, start: "top center", end: "bottom bottom" }, (tl) => {
    tl.from(".reel", { scale: 1.5, y: 100, opacity: 0, stagger: 0.2, duration: 1 });
  });

  if (mobile) {
    // Each block reveals as it scrolls in, so text is never invisible on screen
    gsap.utils.toArray("#micro-welcome .intro, .flavors-01, #micro-welcome .micro").forEach((el) => {
      gsap.from(el, {
        opacity: 0, y: 60, ease: "none",
        scrollTrigger: { trigger: el, start: "top 95%", end: "top 65%", scrub: 0.5 },
      });
    });
  } else {
    scene("#micro-welcome", { scrub: 1.6, end: "bottom 100%" }, (tl) => {
      tl.from(".intro", { scale: 1.5, y: 100, opacity: 0, stagger: 0.2, duration: 1 }, 0);
      tl.from(".flavors-01", { scale: 1.4, yPercent: 50, opacity: 0, duration: 2 }, 0);
      tl.from(".micro", { scale: 1.4, yPercent: 50, opacity: 0, stagger: 0.2, duration: 1, ease: "power1.in" });
      tl.to(".pl-2", { yPercent: -15 }, 0);
    });
  }

  scene(".micro-01", { scrub: mobile ? 1 : 2, start: "top bottom", end: "bottom top" }, (tl) => {
    tl.to(".main-01", { scale: mobile ? 1.25 : 1.5, ease: "none" });
  });

  scene("#live-resin", { scrub: mobile ? 1 : 1.6, start: "top center", end: "bottom +=200" }, (tl) => {
    tl.from(".wrapper5", { opacity: 0.5, yPercent: 10.6 }, 0);
    tl.from(".flex-ctn", { opacity: 0.5, yPercent: mobile ? 15 : 100.6 }, 0);
    tl.to(".gold-01", { yPercent: mobile ? 20 : 70.6, x: -10, rotate: mobile ? 12 : 30, ease: "power1.in" }, 0.01);
    tl.to(".chrome-01", { yPercent: mobile ? 25 : 90.6, rotate: mobile ? -8 : -15, ease: "power1.in" }, 0);
    tl.to(".rose-01", { yPercent: mobile ? 15 : 100.8, rotate: mobile ? 12 : 30, ease: "power1.in" }, 0);
    tl.to(".lr-01", { scale: 1.5, ease: "power1.in" }, 0);
    tl.to(".lr-02", { yPercent: 10.6 }, 0);
    tl.to(".lr-03", { y: -89.7 }, 0);
  });

  scene("#quick-strike", { scrub: mobile ? 1 : 3, start: "top center", end: "bottom 100%" }, (tl) => {
    tl.to(".qs-02", { yPercent: mobile ? 60 : 185, rotate: mobile ? -20 : -45, ease: "power1.in" }, 0);
    tl.to(".qs-01", { y: mobile ? -80 : -200, scale: 1, ease: "power1.in" }, 0);
    tl.to(".qs-03", { yPercent: mobile ? -12 : -30, ease: "power1.in" }, 0);
  });

  /* ---------- Mainline ---------- */
  scene("#mainline-block", { scrub: mobile ? 1 : 2, start: "top center", end: "bottom 100%" }, (tl) => {
    tl.from("#mainline-block", { opacity: 0 }, 0);
    tl.from(".block", { opacity: 0, y: mobile ? 50 : 100, stagger: 0.2 }, 0);
  });

  scene("#mainline-spec", { scrub: mobile ? 1 : 2, start: "top bottom", end: "35% top" }, (tl) => {
    tl.to(".ml-03", { yPercent: -28, rotate: 10, scale: 0.9 }, 0);
    tl.from("#mainline-spec", { opacity: 0 }, 0);
    tl.to(".ml-02", { yPercent: -20 }, 0);
  });

  if (mobile) {
    gsap.utils.toArray(".mainline-battery .row").forEach((row) => {
      gsap.from(row, {
        opacity: 0, y: 60,
        scrollTrigger: { trigger: row, start: "top 90%", end: "top 60%", scrub: 0.5 },
      });
    });
  } else {
    scene("#mainline-airflow", { scrub: 2, end: "+=500" }, (tl) => {
      tl.from(".row", { opacity: 0, y: 200, stagger: 0.5, duration: 2 });
    });
  }
});
