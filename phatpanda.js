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



gsap.from(".hero-title", {
    duration: 1,
    opacity:0,
    y: 100,
    ease: "sine.inOut"
});


const phat = gsap.timeline({
  scrollTrigger:{
    scrub:2,
    trigger:"#lr-section-01",
    start:"top center",
    end:"bottom 100%",
  },
});

phat.fromTo(".bg-img",{opacity:0,scale:1.2}, {opacity:1, scale:1, ease: "none", duration:2}, 0);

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


const phat2 = gsap.timeline({
  scrollTrigger:{
    scrub:2,
    trigger:"#lr-section-02",
    start:"top center",
    end:"bottom 100%",
  },
});

phat2.fromTo(".lr-wrapper-2",{opacity:0,y:100}, {opacity:1, scale:1,y:0, ease: "none", duration:2}, 0);