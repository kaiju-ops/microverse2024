import { gsap } from "gsap";
import LocomotiveScroll from 'locomotive-scroll';
import Lenis from '@studio-freight/lenis'
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { EaselPlugin } from "gsap/EaselPlugin";
// Import Highway
import Highway from '@dogstudio/highway';


gsap.registerPlugin(ScrollTrigger,ScrollToPlugin,EaselPlugin);


const lenis = new Lenis({
	lerp:0.07,
	duration:1.2,

});

lenis.on('scroll', (e) => {
  console.log(e)
})

lenis.on('scroll', ScrollTrigger.update)

gsap.ticker.add((time)=>{
  lenis.raf(time * 1000)
})

gsap.ticker.lagSmoothing(0)



// When the user scrolls the page, execute myFunction
window.onscroll = function() {myFunction()};

// Get the navbar
var navbar = document.getElementById("navbar");

// Get the offset position of the navbar
var sticky = navbar.offsetTop;

// Add the sticky class to the navbar when you reach its scroll position. Remove "sticky" when you leave the scroll position
function myFunction() {
  if (window.pageYOffset >= sticky) {
    navbar.classList.add("sticky")
  } else {
    navbar.classList.remove("sticky");
  }
}

const tl1 = gsap.timeline({
  scrollTrigger:{
    scrub:3,
    trigger:"#micro-welcome",
    start:"top center",
    end:"bottom +=1000",
  },
});

tl1.from(".intro", {scale:1.5, y:100, opacity:0,stagger:.2, duration:1}, 0);
tl1.from(".flavors-01", {scale:1.4, yPercent:50,opacity:0, duration:2}, 0);
tl1.from(".micro", {scale:1.4, yPercent:50,opacity:0, stagger:.2, duration:1, ease: "power1.in"});
tl1.to(".pl-2", {yPercent:-15,}, 0);

gsap.to(".main-01", {
  scale:1.5,
  ease: "none",
  scrollTrigger: {
    trigger: ".micro-01",
    // start: "top bottom", // the default values
    // end: "bottom top",
    scrub: 2,
  }, 
});

gsap.from(".wrapper", { opacity: 0, y: 100, duration: 1, delay:2 });

const tl2 = gsap.timeline({
  scrollTrigger:{
    scrub:2,
    trigger:"#micro-reel",
    start:"top center",
    end:"bottom bottom",
  },
});

tl2.from(".reel", {scale:1.5, y:100, opacity:0,stagger:.2, duration:1});





const scene1 = gsap.timeline({
  scrollTrigger:{
    scrub:8,
    trigger:"#live-resin",
    start:"top top",
    end:"bottom +=1000",
  },
});
	scene1.from(".wrapper5", { opacity:0.5,yPercent: 10.6 });
	scene1.from(".flex-ctn", { opacity:0.5,yPercent: 100.6 }, 0);
	scene1.to(".gold-01", { yPercent: 70.6, x:-10, rotate:30, ease: "power1.in" }, 0.01);
	scene1.to(".chrome-01", { yPercent: 90.6, rotate:-15, ease: "power1.in" }, 0);
	scene1.to(".rose-01", { yPercent: 100.8, rotate:30, ease: "power1.in" }, 0);
  scene1.to(".lr-01", { scale:1.5, ease: "power1.in" }, 0);
  scene1.to(".lr-02", { yPercent: 10.6  }, 0);
  scene1.to(".lr-03", { y: -89.7}, 0);


const scene2 = gsap.timeline({
  scrollTrigger:{
    scrub:1.6,
    trigger:"#quick-strike",
    start:"top center",
    end:"bottom bottom",
  },
});

scene2.to(".qs-02", { yPercent: 185, rotate:-45, ease: "power1.in" }, 0);
scene2.to(".qs-01", { y: -300, scale:1, ease: "power1.in" }, 0);
scene2.to(".qs-03", { yPercent: -30, ease: "power1.in" }, 0);

const scene3 = gsap.timeline({
  scrollTrigger:{
    scrub:3,
    trigger:"#dual",
    start:"top center",
    end:"bottom +=1000",
  },
});


scene3.to(".dual-02",{scale:1.3,ease: "power1.in" }, 0);
scene3.to(".dual-01", {scale:0.9}, 0);
scene3.from(".fade",{opacity:0, stagger:0.1, ease: "power1.in"}, 0);


const scene4 = gsap.timeline({
  scrollTrigger:{
    scrub:2,
    trigger:"#mainline",
    start:"top top",
    end:"bottom top",
  },
});

scene4.to(".hero-title",{scale:3.5, y:-200, opacity:0, ease: "power1.in" }, 0);


const scene5 = gsap.timeline({
  scrollTrigger:{
    scrub:2,
    trigger:"#mainline-block",
    start:"top center",
    end:"bottom 100%",
  },
});

scene5.from("#mainline-block",{opacity:0,}, 0);
scene5.from(".block",{opacity:0, y:100, stagger:0.2}, 0);

const scene6 = gsap.timeline({
  scrollTrigger:{
    scrub:2,
    trigger:"#mainline-spec",
    start:"top bottom",
    end:"35% top",
  },
});

scene6.to(".ml-03",{yPercent:-28, rotate:10, scale:0.9}, 0)
scene6.from("#mainline-spec",{opacity:0,}, 0);
scene6.to(".ml-02",{yPercent:-20}, 0);

gsap.to(".ml-04", {
    duration: 1.5,
    y: -20,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});

gsap.to(".ml-03", {
    duration: 1.5,
    y: -20,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});

gsap.to(".ml-bar", {
    duration: 1.5,
    y: -10,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});



const resin = gsap.timeline({
  scrollTrigger:{
    scrub:2,
    trigger:"#liveresin-block",
    start:"top center",
    end:"bottom 100%",
  },
});

resin.from("#liveresin-block",{opacity:0,}, 0);
resin.from(".block-lr",{opacity:0, y:100, stagger:0.2}, 0);

const resin2 = gsap.timeline({
  scrollTrigger:{
    scrub:2,
    trigger:"#panda-block",
    start:"top center",
    end:"bottom 100%",
  },
});

resin2.from("#panda-block",{opacity:0,}, 0);
resin2.from(".panda-wrapper",{opacity:0, y:100, stagger:0.2}, 0);

gsap.to(".lr-a", {
    duration: 1.5,
    y: -10,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});



