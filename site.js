// Shared setup for every page: smooth scroll, loader, menu, videos, helpers.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";
import { initMenu } from "./menu.js";

gsap.registerPlugin(ScrollTrigger);
gsap.config({ nullTargetWarn: false });

// Don't recalculate pins when a phone's address bar shows or hides
ScrollTrigger.config({ ignoreMobileResize: true });

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const touchOnly = ScrollTrigger.isTouch === 1;

/* Smooth scroll: mouse and trackpad only. Phones keep native scrolling. */
if (!touchOnly && !reduceMotion) {
  const lenis = new Lenis({ lerp: 0.07 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  window.addEventListener("microbar:menu", (e) => (e.detail ? lenis.stop() : lenis.start()));
}

/* Loader: hide on load, or after 4s so slow phones aren't stuck on it */
function reveal() {
  document.body.classList.add("loaded");
}
if (document.readyState === "complete") reveal();
window.addEventListener("load", () => {
  reveal();
  ScrollTrigger.refresh();
  // Links like /#map: jump again now that images have their final height
  if (window.location.hash.length > 1) {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
});
setTimeout(reveal, 4000);

/* Only play videos that are on screen */
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) target.pause();
      else {
        const playing = target.play();
        if (playing) playing.catch(() => {});
      }
    });
  }, { rootMargin: "200px" });
  document.querySelectorAll("video[autoplay]").forEach((video) => {
    video.muted = true; // iOS won't autoplay without this
    observer.observe(video);
  });
}

initMenu();

/* ---------- Helpers ---------- */

const exists = (selector) => document.querySelector(selector) !== null;

// Builds animations for the current breakpoint and rebuilds them when it changes
function responsive(build) {
  gsap.matchMedia().add(
    { mobile: "(max-width: 799px)", desktop: "(min-width: 800px)" },
    (context) => { build(context.conditions.mobile); }
  );
}

// One scroll-driven timeline. Skipped when the section isn't on this page.
// "trigger" can be a selector or an element.
function scene(trigger, options, build) {
  const element = typeof trigger === "string" ? document.querySelector(trigger) : trigger;
  if (!element) return;
  build(gsap.timeline({
    scrollTrigger: Object.assign({ trigger: element, start: "top top", scrub: 1 }, options),
  }));
}

// Endless up-and-down float
function float(selector, y = -10, delay = 0) {
  if (reduceMotion || !exists(selector)) return;
  gsap.to(selector, { y, delay, duration: 1.5, repeat: -1, yoyo: true, ease: "sine.inOut" });
}

export { gsap, ScrollTrigger, exists, responsive, scene, float };
