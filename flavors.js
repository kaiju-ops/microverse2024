// Mainline flavor pages (12 flavors + Blue Hawaiian Punch)
import { gsap, responsive, scene, float } from "./site.js";

// Page-load intro
const intro = gsap.timeline({ defaults: { duration: 0.725, ease: "power2.inOut" } });
intro.fromTo(".mb-01", { scale: 0.3, opacity: 1 }, { scale: 1, opacity: 0, delay: 1 });
intro.from(".pl-01", { rotate: 25, opacity: 0 });
intro.add(() => float(".pl-01"));
float(".pl-b1");
float(".pl-b3");

responsive((mobile) => {
  scene("#pink-intro", { scrub: mobile ? 0.5 : 2, end: "bottom 35%" }, (tl) => {
    tl.to(".fade", { opacity: 0 });
  });

  // Flavor name -> product slides across -> specs
  scene("#pink-sec2", {
    scrub: mobile ? 0.6 : 2,
    pin: true,
    pinSpacing: false,
    end: "bottom +=500",
  }, (tl) => {
    tl.from(".pink-wrapper-text", { opacity: 0, duration: 1 });
    tl.from(".pl-02", { opacity: 0, duration: 2 }, "<");
    tl.to(".pink-wrapper-text", { duration: 2 }); // hold so it can be read
    tl.to(".pink-wrapper-text", { opacity: 0, duration: 1 });
    tl.to(".pl-02", { x: -400, rotate: 25, scale: 1.1, duration: 2 }, "<");
    tl.from(".pink-wrapper-text-2", { opacity: 0, duration: 1 });
    tl.to(".pink-wrapper-text-2", { duration: 3 }); // hold
    tl.to("#pink-sec2", { opacity: 0, duration: 1 });
  });

  scene("#pink-sec3", { scrub: mobile ? 0.6 : 2, pin: true, end: mobile ? "+=600" : "+=1000" }, (tl) => {
    tl.from(".pink-wrapper-text-3", { opacity: 0, duration: 1 });
    tl.to(".pink-wrapper-text-3", { duration: 1 });
  });

  // Airflow -> two product shots -> "Available now"
  scene("#pink-sec4", { scrub: mobile ? 0.6 : 1, pin: true, end: mobile ? "+=2000" : "+=1500" }, (tl) => {
    tl.fromTo(".pl-06", { opacity: 0 }, { opacity: 1, y: 20, duration: 1, ease: "power2.inOut" });
    tl.fromTo("#text-sec4", { opacity: 0 }, { opacity: 1, y: -20, duration: 1 }, "<");
    tl.to(".pl-06", { duration: 1.5 }); // hold
    tl.to([".pl-06", "#text-sec4"], { opacity: 0, duration: 1 });
    tl.fromTo(".pl-07", { opacity: 0 }, { opacity: 1, duration: 1, ease: "power2.inOut" });
    tl.to(".pl-07", { y: -20, opacity: 0, duration: 1 }, "+=0.5");
    tl.fromTo(".pl-08", { opacity: 0 }, { opacity: 1, duration: 1, ease: "power2.inOut" });
    tl.to(".pl-08", { y: 20, opacity: 0, duration: 1 }, "+=0.5");
    tl.fromTo("#cta", { autoAlpha: 0 }, { autoAlpha: 1, y: 20, duration: 1, ease: "power2.inOut" });
    tl.to("#cta", { duration: 0.75 }); // hold so the button can be tapped
  });

  /* Blue Hawaiian Punch */
  scene("#bhp-sec1", { scrub: mobile ? 0.6 : 2, pin: true, end: mobile ? "+=1400" : "+=2000" }, (tl) => {
    tl.from("#bhp-text-1", { opacity: 0, duration: 1 });
    tl.fromTo("#bhp-img-1", { display: "block", autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, "<");
    tl.to("#bhp-img-1", { autoAlpha: 0, duration: 0.5 }, "+=1");
    tl.set("#bhp-img-1", { display: "none" });
    tl.fromTo("#bhp-img-2", { display: "none", autoAlpha: 0 }, { display: "block", autoAlpha: 1, duration: 1 });
    tl.to("#bhp-img-2", { duration: 1 });
  });

  scene("#bhp-sec2", { scrub: mobile ? 0.6 : 2, pin: true, end: mobile ? "+=1400" : "+=1500" }, (tl) => {
    tl.fromTo("#bhp-vid1", { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1, duration: 1 });
    tl.fromTo("#bhp-vid2", { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1, duration: 1 }, "+=0.5");
    tl.fromTo("#bhp-cta", { autoAlpha: 0 }, { autoAlpha: 1, y: -20, duration: 1 });
    tl.to("#bhp-cta", { duration: 0.75 });
  });
});
