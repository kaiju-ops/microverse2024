import { gsap } from "gsap";
import LocomotiveScroll from 'locomotive-scroll';
import Lenis from '@studio-freight/lenis'
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { EaselPlugin } from "gsap/EaselPlugin";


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
tl1.from(".micro", {scale:1.4, yPercent:50,opacity:0, stagger:.2, duration:1});
tl1.to(".pl-2", {yPercent:-15,}, 0);

gsap.to(".main-01", {
  scale:1.2,
  ease: "none",
  scrollTrigger: {
    trigger: ".micro-01",
    // start: "top bottom", // the default values
    // end: "bottom top",
    scrub: true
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
    scrub:3,
    trigger:"#live-resin",
    start:"top center",
    end:"bottom 100%",
  },
});
	scene1.from(".wrapper5", { opacity:0.5,yPercent: 10.6 });
	scene1.from(".flex-ctn", { opacity:0.5,yPercent: 100.6 }, 0);
	scene1.to(".gold-01", { yPercent: -20.6, x:-10, rotate:30, ease: "power1.in" }, 0.01);
	scene1.to(".chrome-01", { yPercent: 40.6, rotate:-15, ease: "power1.in" }, 0);
	scene1.to(".rose-01", { yPercent: 80.8, rotate:30, ease: "power1.in" }, 0);
    scene1.to(".lr-01", { scale:1.5, ease: "power1.in" }, 0);
    scene1.to(".lr-02", { yPercent: 10.6  }, 0);
    scene1.to(".lr-03", { y: -89.7}, 0);


const scene2 = gsap.timeline({
  scrollTrigger:{
    scrub:3,
    markers:true,
    trigger:"#quick-strike",
    start:"top top",
    end:"45% 100%",
  },
});

scene2.from(".qs-01", {scale:0.9, y:100,},0);
scene2.from(".qs-02", {yPercent: -20.6, x:-10, rotate:30, scale:0.5, ease: "power1.in"},0);
