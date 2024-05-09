import { gsap } from "gsap";
import LocomotiveScroll from 'locomotive-scroll';
import Lenis from '@studio-freight/lenis'
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { EaselPlugin } from "gsap/EaselPlugin";
// Import Highway
import Highway from '@dogstudio/highway';


gsap.registerPlugin(ScrollTrigger,ScrollToPlugin,EaselPlugin);

// For Live Projects
window.addEventListener('load',function(){
  document.querySelector('body').classList.add("loaded")  
});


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

document.addEventListener('DOMContentLoaded', function () {
            const toggleButton = document.querySelector('.toggle button');
            const container = document.querySelector('.container');
            const links = document.querySelectorAll('.link');
            let isOpen = false;

            const timeline = gsap.timeline({ paused: true });

            timeline.to(container, {
                duration: 1,
                ease: "power3.inOut",
                clipPath: 'polygon(0 0, 0 100%, 100% 100%, 100% 0)',
            });

            timeline.to(links, {
                duration: 1,
                top: 0,
                opacity: 1,
                stagger: 0.05,
                ease: "power3.inOut",
            }, "-=1"); 

            toggleButton.addEventListener('click', function() {
                if (isOpen) {
                    timeline.reverse();
                } else {
                    timeline.play();
                }
            isOpen = !isOpen;
            });
        });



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
    end:"bottom +=100",
  },
});

hero.to(".hero-title",{opacity:0,scale:1.8});


const resin = gsap.timeline({
  scrollTrigger:{
    scrub:2,
    pin:true,
    trigger:"#phat-block",
    start:"top top",
    end:"bottom +=100",
  },
});

resin.from("#phat-block",{opacity:0,}, 0);
resin.from(".block-lr",{opacity:0, y:100, stagger:0.2}, 0);


const resin2 = gsap.timeline({
  scrollTrigger:{
    pin:true,
    scrub:1.6,
    trigger:"#lr-section-03",
    start:"top top",
    end:"bottom top",
  },
});

resin2.from("#lr-section-03",{opacity:0,}, 0);
resin2.fromTo(".lr-p-3",{opacity:0,y:100}, {opacity:1, scale:1,y:0, ease: "none", duration:1});
resin2.to(".lr-p-3",{duration:1}, 0);
resin2.to(".lr-p-3",{opacity:0, duration:1, });
resin2.to(".bg-img-2",{opacity:0,});
resin2.from(".bg-img-3",{scale:1.2, opacity:0,});
resin2.from(".lr-img-1",{opacity:0, y:100, duration:1, ease:"none"});
resin2.from(".lr-img-2",{opacity:0, y:100, ease:"none"});
resin2.to(".lr-img-1",{opacity:0, y:-100, duration:1, ease:"none",});
resin2.from(".bg-img-4",{scale:1.2, opacity:0,});
resin2.from(".lr-img-3",{opacity:0, y:100, duration:1, ease:"none"});
resin2.to(".lr-img-3",{opacity:0, y:-100, duration:1, ease:"none",})
resin2.from(".bg-img-5",{scale:1.2, opacity:0,});
resin2.from(".lr-img-4",{opacity:0, y:100, duration:1, ease:"none"});
resin2.to("#lr-section-03",{opacity:0, duration:1, ease:"none"});





