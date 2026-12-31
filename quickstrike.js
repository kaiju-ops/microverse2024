// Quickstrike landing page + every Quickstrike flavor page
import { gsap, responsive, scene, float } from "./site.js";

const intro = { duration: 1.8, opacity: 0, y: 30, ease: "sine.inOut" };
gsap.from(".phat1", Object.assign({ stagger: 0.2 }, intro));
gsap.from("[id^='title-bg-']", Object.assign({}, intro)); // covers every flavor
gsap.from(".qs-img-1", Object.assign({}, intro));
gsap.from("[class*='qs-pattern-bg']", { duration: 3.8, opacity: 0, y: -100, ease: "sine.inOut" });

// Start floating only after the intro, so the two don't fight over "y"
float(".qs-img-1", -10, 1.8);
float(".wiggle", 10, 1.8);

responsive((mobile) => {
  const scrub = mobile ? 0.6 : 2;
  const pin = (desktopEnd, mobileEnd) => ({ pin: true, scrub, end: mobile ? mobileEnd : desktopEnd });

  /* The highlight blocks are position:absolute, so pinning them adds no
     scroll space and the next scene starts too early. On phones, pin the
     section around them instead. */
  const highlight = (name, desktopEnd, mobileEnd, build) => {
    const block = document.querySelector(`.${name}-content-1`);
    if (block) scene(mobile ? block.parentNode : block, pin(desktopEnd, mobileEnd), build);
  };

  /* Order matters: pinned scenes must be created top-to-bottom as they
     appear on the page, or later ones start at the wrong scroll position. */

  scene("#qs-intro", { scrub, start: "top 35%", end: "bottom 85%" }, (tl) => {
    tl.to(".qs-img-1", { yPercent: -10 });
    tl.from(".qs-img-2", { opacity: 0 });
    tl.from(".qs-img-3", { opacity: 0 });
  });

  scene("#quickstrike-block", pin("+=3000", "+=1200"), (tl) => {
    tl.from("#quickstrike-block", { opacity: 0, duration: 1 });
    tl.to("#quickstrike-block .row", { duration: 3 });
    tl.from(".block-video", { opacity: 0, duration: 2 });
    tl.to(".block-video", { duration: 2 });
    tl.to("#quickstrike-block", { opacity: 0, duration: 1 });
  });

  scene("#qs-section-01", pin("+=3000", "+=1800"), (tl) => {
    tl.from(".qs-vid-1", { opacity: 0, duration: 2 });
    tl.from(".qs-section-header", { opacity: 0, duration: 2 });
    tl.from(".qs-section-p", { opacity: 0, y: mobile ? 40 : 100, duration: 2 });
    [".qs-vid-2", ".qs-vid-3", ".qs-vid-4"].forEach((video) => {
      tl.from(video, { opacity: 0, y: 100, duration: 2 });
      tl.to(video, { duration: 1 });
    });
  });

  // Year of the Dragon
  highlight("df", "+=1000", "+=1500", (tl) => {
    tl.from(".qs-content-img", { opacity: 0, scale: 1.5 });
    tl.to(".qs-content-img", { opacity: 0 });
    tl.to(".qs-content-img-3", { opacity: 0, scale: 0.9 });
    tl.from(".qs-content-img-2", { opacity: 0, scale: 0.9 });
    tl.from(".qs-content-img-4", { opacity: 0, scale: 0.9 });
    tl.from(".qs-content-img-5", { opacity: 0 });
    tl.from(".qs-vid-5", { opacity: 0 });
    tl.to(".df-content-1", { opacity: 0 });
  });

  // Blackberry Slush, Rocket Popz, Blood Orange, Cucumber Water
  ["bs", "rp", "bo", "cw"].forEach((name) => {
    highlight(name, "+=1000", "+=1200", (tl) => {
      const rotate = name === "bs" ? 0 : 10;
      tl.to(`.${name}-img-1`, { scale: 0.5, rotate, duration: 2 });
      tl.from(`.${name}-vid-bg`, { opacity: 0, duration: 1 }, "-=1");
      tl.from(`.${name}-img-2`, { opacity: 0, duration: 4 });
      tl.to(`.${name}-img-1`, { opacity: 0, duration: 2 });
      tl.from(`.${name}-img-3`, { opacity: 0, duration: 2 });
      tl.to(`.${name}-img-2`, { opacity: 0, duration: 2 }, "-=1");
    });
  });

  // Strawberry Ice Cream Cake
  highlight("sc", "+=1000", "+=1200", (tl) => {
    tl.to(".sc-img-1", { scale: 0.5, duration: 1 });
    tl.from(".sc-img-2", { opacity: 0, duration: 1 });
    tl.to(".sc-img-1", { opacity: 0, duration: 1 });
    tl.from(".sc-img-3", { opacity: 0, duration: 1 });
    tl.to(".sc-img-2", { opacity: 0, duration: 1 }, "-=1");
    tl.to(".sc-content-1", { opacity: 0, duration: 1 }, "+=0.5");
  });

  // Zhirley Temple
  highlight("zt", "+=1000", "+=1200", (tl) => {
    tl.to(".zt-img-1", { scale: 0.5, opacity: 0, duration: 1 });
    tl.from(".zt-vid-bg", { opacity: 0, duration: 1 }, "-=1");
    tl.from(".zt-img-2", { opacity: 0, scale: 0.5, duration: 1 });
    tl.to(".zt-img-2", { opacity: 0, duration: 1 }, "+=0.5");
    tl.from(".zt-img-3", { opacity: 0, scale: 0.5, duration: 1 }, "<");
    tl.to(".zt-img-3", { duration: 0.5 });
  });

  // Allstar Apple
  highlight("aa", "+=1000", "+=1000", (tl) => {
    tl.to(".aa-img-1", { scale: 0.5, opacity: 0, duration: 2 });
    tl.from(".aa-img-2", { opacity: 0, duration: 2 });
    tl.to(".aa-img-2", { duration: 1 });
  });

  // Last section on every flavor page, so it is created last
  scene("#qs-highlight-2", pin("+=800", "+=500"), (tl) => {
    tl.from(".qs-content-img-6", { opacity: 0, duration: 1 });
    tl.to(".qs-content-img-6", { duration: 1 });
  });
});
