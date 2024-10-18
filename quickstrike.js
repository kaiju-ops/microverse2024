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

gsap.from("#title-bg-slush", {
    duration: 1.8,
    opacity:0,
    stagger:0.2,
    y: 30,
    ease: "sine.inOut"
});

gsap.from("#title-bg-dragon", {
    duration: 1.8,
    opacity:0,
    stagger:0.2,
    y: 30,
    ease: "sine.inOut"
});

gsap.from("#title-bg-allstar", {
    duration: 1.8,
    opacity:0,
    stagger:0.2,
    y: 30,
    ease: "sine.inOut"
});

gsap.from("#title-bg-cake", {
    duration: 1.8,
    opacity:0,
    stagger:0.2,
    y: 30,
    ease: "sine.inOut"
});

gsap.from("#title-bg-zhirley", {
    duration: 1.8,
    opacity:0,
    stagger:0.2,
    y: 30,
    ease: "sine.inOut"
});

gsap.from("#title-bg-rocket", {
    duration: 1.8,
    opacity:0,
    stagger:0.2,
    y: 30,
    ease: "sine.inOut"
});

gsap.from(".qs-img-1", {
    duration: 1.8,
    opacity:0,
    y: 30,
    ease: "sine.inOut"
});

gsap.from(".qs-pattern-bg", {
    duration: 3.8,
    opacity:0,
    y: -100,
    ease: "sine.inOut"
});


gsap.to(".qs-img-1", {
    duration: 1.5,
    y: -10,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});

gsap.to(".wiggle", {
    duration: 1.5,
    y: 10,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});

// const hero = gsap.timeline({
//   scrollTrigger:{
//     scrub:1,
//     trigger:"#quick-strike",
//     start:"top top",
//     end:"bottom 50%",
//   },
// });

// hero.to(".quick-01",{opacity:0,scale:1.8});


const quick = gsap.timeline({
  scrollTrigger:{
    scrub:1.6,
    ease:"none",
    trigger:"#qs-intro",
    start:"top 35%",
    end:"bottom 85%",
  },
});

quick.to(".qs-img-1",{yPercent:-10}), 0; 
quick.from(".qs-img-2",{opacity:0}),0;
quick.from(".qs-img-3",{opacity:0}), 0;


const quick2 = gsap.timeline({
  scrollTrigger:{
    scrub:6,
    pin:true,
    ease:"none",
    trigger:"#quickstrike-block",
    start:"top top",
    end:"+=3000",
  },
});

quick2.from("#quickstrike-block",{opacity:0,duration:2});
quick2.from(".block-lr",{opacity:0, y:100, stagger:0.2, duration:2});
quick2.from(".block-lr-2",{opacity:0, y:100,duration:2});
quick2.to(".lr-wrapper",{opacity:0, y:100,duration:2});
quick2.from(".block-video",{opacity:0,duration:2});
quick2.from(".block-video-p",{opacity:0,duration:2});
quick2.to(".block-video",{duration:2});
quick2.to("#quickstrike-block",{opacity:0,duration:2});

const quick3 = gsap.timeline({
  scrollTrigger:{
    scrub:4,
    pin:true,
    ease:"none",
    trigger:"#qs-section-01",
    start:"top top",
    end:"+=3000",
  },
});

quick3.from(".qs-vid-1",{opacity:0,duration:2});
quick3.from(".qs-section-header",{opacity:0,duration:2});
quick3.from(".qs-section-p",{opacity:0, y:100,duration:2});
quick3.from(".qs-vid-2",{opacity:0, y:100,duration:2});
quick2.to(".qs-vid-2",{duration:2});
quick3.from(".qs-vid-3",{opacity:0, y:100,duration:2});
quick3.from(".qs-vid-4",{opacity:0, y:100,duration:2});

const quick4 = gsap.timeline({
  scrollTrigger:{
    scrub:1.2,
    pin:true,
    ease:"none",
    trigger:".df-content-1",
    start:"top top",
    end:"bottom +=500",
  },
});

quick4.from(".qs-content-img",{opacity:0,scale:1.5, duration:1});
quick4.to(".qs-content-img",{opacity:0, duration:1})
quick4.to(".qs-content-img-3",{opacity:0, scale:0.9,duration:1});
quick4.from(".qs-content-img-2",{opacity:0, scale:0.9,duration:1});
quick4.from(".qs-content-img-4",{opacity:0, scale:0.9,duration:1});
quick4.from(".qs-content-img-5",{opacity:0, duration:1});
quick4.from(".qs-vid-5",{opacity:0, duration:1});
quick4.to (".df-content-1",{opacity:0, duration:1});

const quick5 = gsap.timeline({
  scrollTrigger:{
    scrub:4,
    pin:true,
    ease:"none",
    trigger:".bs-content-1",
    start:"top top",
    end:"+=1000",
  },
});

quick5.to(".bs-img-1",{scale:0.5, duration:2});
quick5.from(".bs-img-2",{opacity:0, duration:4});
quick5.to(".bs-img-1",{opacity:0, duration:2});
quick5.from(".bs-img-3",{opacity:0, duration:2});
quick5.to(".bs-img-2",{opacity:0, duration:2},"-=1");

const quick6 = gsap.timeline({
  scrollTrigger:{
    scrub:2,
    pin:true,
    ease:"none",
    trigger:"#qs-highlight-2",
    start:"top top",
    end:"bottom +=100",
  },
});

quick6.from(".qs-content-img-6",{opacity:0, duration:2});

const quick7 = gsap.timeline({
  scrollTrigger:{
    scrub:1.2,
    pin:true,
    ease:"none",
    trigger:".sc-content-1",
    start:"top top",
    end:"bottom +=500",
  },
});

quick7.to(".sc-img-1",{scale:0.5, duration:1});
quick7.from(".sc-img-2",{opacity:0, duration:1});
quick7.to(".sc-img-1",{opacity:0, duration:1});
quick7.from(".sc-img-3",{opacity:0, duration:1});
quick7.to(".sc-img-2",{opacity:0, duration:1},"-=1");
quick7.to(".sc-content-1",{opacity:0, duration:1});

const zhirley = gsap.timeline({
  scrollTrigger:{
    scrub:1.2,
    pin:true,
    ease:"none",
    trigger:".zt-content-1",
    start:"top top",
    end:"bottom +=500",
  },
});

zhirley.to(".zt-img-1",{scale:0.5, opacity:0, duration:1});
zhirley.from(".zt-vid-bg",{opacity:0, duration:1}, "-=1");
zhirley.from(".zt-img-2",{opacity:0, scale:0.5, duration:1});
zhirley.from(".zt-img-3",{opacity:0, scale:0.5, duration:2});
zhirley.to(".zt-img-2",{opacity:0,});


const apple = gsap.timeline({
  scrollTrigger:{
    scrub:2,
    pin:true,
    ease:"none",
    trigger:".aa-content-1",
    start:"top top",
    end:"bottom +=500",
  },
});

apple.to(".aa-img-1",{scale:0.5, opacity:0, duration:2});
apple.from(".aa-img-2",{opacity:0, duration:2});


const rocket = gsap.timeline({
  scrollTrigger:{
    scrub:4,
    pin:true,
    ease:"none",
    trigger:".rp-content-1",
    start:"top top",
    end:"+=1000",
  },
});

rocket.to(".rp-img-1",{scale:0.5, rotate:10, duration:2});
rocket.from(".rp-img-2",{opacity:0, duration:4});
rocket.to(".rp-img-1",{opacity:0, duration:2});
rocket.from(".rp-img-3",{opacity:0, duration:2});
rocket.to(".rp-img-2",{opacity:0, duration:2},"-=1");


const bloodorange = gsap.timeline({
  scrollTrigger:{
    scrub:4,
    pin:true,
    ease:"none",
    trigger:".bo-content-1",
    start:"top top",
    end:"+=1000",
  },
});

bloodorange.to(".bo-img-1",{scale:0.5, rotate:10, duration:2});
bloodorange.from(".bo-vid-bg",{opacity:0, duration:1}, "-=1");
bloodorange.from(".bo-img-2",{opacity:0, duration:4});
bloodorange.to(".bo-img-1",{opacity:0, duration:2});
bloodorange.from(".bo-img-3",{opacity:0, duration:2});
bloodorange.to(".bo-img-2",{opacity:0, duration:2},"-=1");


const water = gsap.timeline({
  scrollTrigger:{
    scrub:4,
    pin:true,
    ease:"none",
    trigger:".cw-content-1",
    start:"top top",
    end:"+=1000",
  },
});

water.to(".cw-img-1",{scale:0.5, rotate:10, duration:2});
water.from(".cw-vid-bg",{opacity:0, duration:1}, "-=1");
water.from(".cw-img-2",{opacity:0, duration:4});
water.to(".cw-img-1",{opacity:0, duration:2});
water.from(".cw-img-3",{opacity:0, duration:2});
water.to(".cw-img-2",{opacity:0, duration:2},"-=1");

