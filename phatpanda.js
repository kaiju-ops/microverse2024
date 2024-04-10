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
    trigger:"#phat-block",
    start:"top center",
    end:"bottom 100%",
  },
});

resin.from("#phat-block",{opacity:0,}, 0);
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

const resin2 = gsap.timeline({
  scrollTrigger:{
    pin:true,
    scrub:1.6,
    trigger:"#lr-section-03",
    start:"top top",
    end:"bottom top",
  },
});

// resin2.from("#lr-section-03",{opacity:0,}, 0);
resin2.fromTo(".lr-p-3",{opacity:0,y:100}, {opacity:1, scale:1,y:0, ease: "none", duration:1});
resin2.to(".lr-p-3",{duration:1}, 0);
resin2.to(".lr-p-3",{opacity:0, duration:1, });
resin2.to(".bg-img-2",{opacity:0,});
resin2.from(".bg-img-3",{scale:1.2, opacity:0,});
resin2.from(".lr-img-1",{opacity:0, y:100, duration:1, ease:"none"});
resin2.from(".lr-img-2",{opacity:0, y:100, ease:"none"});
resin2.to(".lr-img-1",{opacity:0, y:-100, duration:1, ease:"none",});
resin2.from(".bg-img-4",{scale:1.2, opacity:0,});
resin2.to(".lr-img-1",{opacity:0, y:-100, duration:1, ease:"none",});
resin2.from(".lr-img-3",{opacity:0, y:100, duration:1, ease:"none"});
resin2.from(".bg-img-5",{scale:1.2, opacity:0,});
resin2.to(".lr-img-3",{opacity:0, y:-100, duration:1, ease:"none",})
resin2.from(".lr-img-4",{opacity:0, y:100, duration:1, ease:"none"});
resin2.to("#lr-section-03",{opacity:0, duration:1, ease:"none"});





