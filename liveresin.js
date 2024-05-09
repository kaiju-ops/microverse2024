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

gsap.to(".lr-a", {
    duration: 1.5,
    y: -10,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});

gsap.to(".lr-b", {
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
    scrub:1.6,
    trigger:"#live-flavors",
    start:"top 35%",
    end:"bottom 100%",
  },
});

resin2.from("#panda-block",{opacity:0,},0 );
resin2.fromTo(".orbs",{opacity:0, x:150}, {opacity:1, x:60, stagger:0.5, ease: "power3.inOut",duration:4},0);

