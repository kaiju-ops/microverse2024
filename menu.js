// Full-screen menu. Used by every page; safe to call more than once.
import { gsap } from "gsap";

function setup() {
  const button = document.querySelector(".toggle button");
  const container = document.querySelector(".container");
  if (!button || !container || container.dataset.menuReady) return;
  container.dataset.menuReady = "true";

  const overlay = container.querySelector(".overlay");
  const links = container.querySelectorAll(".link");
  let isOpen = false;

  // Accessible names for the icon-only controls
  button.setAttribute("aria-label", "Open menu");
  button.setAttribute("aria-expanded", "false");
  const logo = container.querySelector(".logo a");
  if (logo) logo.setAttribute("aria-label", "Microbar home");
  const insta = container.querySelector(".tagline a");
  if (insta) insta.setAttribute("aria-label", "Microbar on Instagram");

  // Lets the menu scroll by itself when it is taller than the screen
  if (overlay) overlay.setAttribute("data-lenis-prevent", "");

  const timeline = gsap.timeline({
    paused: true,
    onReverseComplete: () => container.classList.remove("is-open"),
  });
  timeline.to(container, {
    duration: 0.8,
    ease: "power3.inOut",
    clipPath: "polygon(0 0, 0 100%, 100% 100%, 100% 0)",
  });
  timeline.to(links, {
    duration: 0.6,
    top: 0,
    opacity: 1,
    stagger: 0.02,
    ease: "power3.out",
  }, "-=0.5");

  function setOpen(open) {
    if (open === isOpen) return;
    isOpen = open;
    if (open) container.classList.add("is-open");
    document.documentElement.classList.toggle("menu-open", open);
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    // site.js listens for this to pause smooth scrolling
    window.dispatchEvent(new CustomEvent("microbar:menu", { detail: open }));
    if (open) timeline.timeScale(1).play();
    else timeline.timeScale(1.6).reverse();
  }

  button.addEventListener("click", () => setOpen(!isOpen));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });
  // Close when a link is tapped (needed for same-page links such as #map)
  links.forEach((link) => link.addEventListener("click", () => setOpen(false)));
}

export function initMenu() {
  // <my-header> is defined in main.js, which runs before DOMContentLoaded
  if (document.readyState === "complete") setup();
  else {
    document.addEventListener("DOMContentLoaded", setup);
    window.addEventListener("load", setup);
  }
}
