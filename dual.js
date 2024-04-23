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


gsap.to(".dual-clouds", {
    duration: 1.5,
    x: 100,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});


const dual = gsap.timeline({
  scrollTrigger:{
    scrub:1.2,
    pin:true,
    ease:"none",
    trigger:"#dual-sec-1",
    start:"top top",
    end:"bottom +=100",
  },
});

dual.from(".dual-arcade-container",{scale:1.8,duration:1});
dual.to(".dual-arcade-container",{y:-100,duration:1}, "-=1");