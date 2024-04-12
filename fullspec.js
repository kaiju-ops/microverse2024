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

gsap.from(".phat1", {
    duration: 1.8,
    opacity:0,
    stagger:0.2,
    y: 30,
    ease: "sine.inOut"
});


const hero = gsap.timeline({
  scrollTrigger:{
    scrub:1,
    trigger:"#phat-panda-hero",
    start:"top top",
    end:"bottom 50%",
  },
});

hero.to(".hero-title",{opacity:0,scale:1.8});


const resin = gsap.timeline({
  scrollTrigger:{
    scrub:1.2,
    pin:true,
    ease:"none",
    trigger:"#fullspec-story",
    start:"top top",
    end:"bottom +=100",
  },
});

resin.from("#fullspec-story",{opacity:0,duration:1});
resin.from(".block-lr",{opacity:0, y:100, stagger:0.2});
resin.from(".block-lr-2",{opacity:0, y:100,});
resin.to(".lr-wrapper",{opacity:0, y:100,});
resin.from(".block-video",{opacity:0,});
resin.to(".block-video",{duration:1});

const resin3 = gsap.timeline({
  scrollTrigger:{
    pin:true,
    scrub:1.6,
    trigger:"#lr-section-03",
    start:"top top",
    end:"bottom top",
  },
});

resin3.from("#lr-section-03",{opacity:0,}, 0);
resin3.from(".lr-img-2",{opacity:0, y:100, ease:"none"});
resin3.to("#lr-section-03",{opacity:0, duration:1, ease:"none"});