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

gsap.to(".pl-b1", {
    duration: 1.5,
    y: -10,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});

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


var tl = gsap.timeline({ defaults: { duration: .725, ease: "power2.inOut" } });
tl.fromTo(".mb-01", { scale:0.3, opacity:1, delay:1}, {scale:1.8, opacity:0, delay:1}, "<") //child tweens will inherit the duration and from the parent timeline!
.from(".pl-b2", { opacity:0, scale:1.4},)
.from(".pl-b1", { opacity:0, scale:3,},)
.from(".pl-01", { rotate:25, opacity:0, yPercent:-10,scale:1.8 },)
.to(".pl-01", {y:-10, repeat:-1, yoyo:true, ease:"since.inOut"}, 0)

const scene7 = gsap.timeline({
  scrollTrigger:{
    scrub:2,
    ease: "power1.in",
    trigger:"#pink-intro",
    start:"top top",
    end:"bottom +=200",
  },
});

scene7.to("#pink-intro",{opacity:0},);
scene7.to(".pl-b2",{scale:3, opacity:0},"<");

gsap.to(".pl-b3", {
    duration: 1.5,
    y: -10,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});



gsap.to(".pl-05", {
    duration: 1.5,
    y: -10,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});




let mm = gsap.matchMedia();

// ULTRAWIDE BREAKPOINT GSAP CODE ---------------------------

mm.add("(min-width: 3440px)", () => {
  // desktop setup code here...
  const pink = gsap.timeline({
  scrollTrigger:{
    scrub:1,
    pin:true,
    pinSpacing:false,
    trigger:"#pink-sec2",
    start:"top top",
    end:"center+=2000 51%",
  },
});

pink.fromTo(".pl-02",{opacity:0}, {scale:1.4, opacity:1, x:-200, duration:1,ease: "power2.inOut"}, 0);
pink.fromTo(".pl-b3",{opacity:0,}, {opacity:1,duration:2, ease: "power2.inOut"});
pink.fromTo(".pink-wrapper-text",{opacity:0}, {opacity:1,ease: "power2.inOut", duration:1},);
pink.fromTo(".pink-wrapper-text",{opacity:1}, {opacity:0},);
pink.to(".pl-02",{scale:0.8, x:-1500, y:-100, rotate:45, duration:1, ease: "power2.inOut"},);
pink.fromTo(".pink-wrapper-text-2",{opacity:0}, {opacity:1,ease: "power2.inOut", duration:1},);
pink.to(".pl-02",{rotate:60, opacity:0},"+=1");
pink.fromTo("#pink-sec2",{opacity:1,}, {opacity:0,});
pink.to(".pink-wrapper-text-2",{duration:1},);


const pink2 = gsap.timeline({
  scrollTrigger:{
    scrub:3,
    pin:true,
    trigger:"#pink-sec3",
    start:"top top",
    end:"bottom +=400",
  },
});

pink2.fromTo(".pl-05",{opacity:0}, {scale:1, opacity:1, x:-200, duration:1,ease: "power2.inOut"});
pink2.fromTo("#text-sec3",{opacity:0}, {opacity:1, y:-20, duration:1,});
pink2.to(".pl-05",{duration:1});
pink2.to(".pl-05",{y:-20, opacity:0, duration:1});
pink2.to("#text-sec3",{y:-20, opacity:0, duration:1});


const pink3 = gsap.timeline({
  scrollTrigger:{
    scrub:1,
    pin:true,
    trigger:"#pink-sec4",
    start:"top top",
    end:"center+=1000 51%",
  },
});

pink3.fromTo(".pl-06",{opacity:0}, {scale:1, opacity:1, y:20, duration:1,ease: "power2.inOut"});
pink3.fromTo("#text-sec4",{opacity:0}, {opacity:1, y:-20, duration:1,});
pink3.to(".pl-06",{duration:1});
pink3.to(".pl-06",{y:-20, opacity:0, duration:1});
pink3.to("#text-sec4",{y:-20, opacity:0, duration:1});
pink3.fromTo(".pl-07",{opacity:0}, {scale:1, opacity:1, x:-300,duration:1,ease: "power2.inOut"});
pink3.fromTo(".pl-08",{opacity:0}, {scale:1, opacity:1, x:300,duration:1,ease: "power2.inOut"});
pink3.to(".pl-07",{y:-20, opacity:0, duration:1});
pink3.to(".pl-08",{y:20, opacity:0, duration:1});
pink3.fromTo("#cta",{opacity:0}, {scale:1, opacity:1, y:20, duration:1,ease: "power2.inOut"});


});

// MEDIUM DESKTOP BREAKPOINT GSAP CODE ---------------------------

mm.add("(min-width: 1920px) and (max-width:3399px)", () => {
  // desktop setup code here...
  const pink = gsap.timeline({
  scrollTrigger:{
    scrub:1,
    pin:true,
    pinSpacing:false,
    trigger:"#pink-sec2",
    start:"top top",
    end:"center+=2000 51%",
  },
});

pink.fromTo(".pl-02",{opacity:0}, {scale:1.4, opacity:1, x:-200, duration:1,ease: "power2.inOut"}, 0);
pink.fromTo(".pl-b3",{opacity:0,}, {opacity:1,duration:2, ease: "power2.inOut"});
pink.fromTo(".pink-wrapper-text",{opacity:0}, {opacity:1,ease: "power2.inOut", duration:1},);
pink.fromTo(".pink-wrapper-text",{opacity:1}, {opacity:0},);
pink.to(".pl-02",{scale:0.8, x:-800, y:-100, rotate:45, duration:1, ease: "power2.inOut"},);
pink.fromTo(".pink-wrapper-text-2",{opacity:0}, {opacity:1,ease: "power2.inOut", duration:1},);
pink.to(".pl-02",{rotate:60, opacity:0},"+=1");
pink.fromTo("#pink-sec2",{opacity:1,}, {opacity:0,});
pink.to(".pink-wrapper-text-2",{duration:1},);


const pink2 = gsap.timeline({
  scrollTrigger:{
    scrub:3,
    pin:true,
    trigger:"#pink-sec3",
    start:"top top",
    end:"bottom +=400",
  },
});

pink2.fromTo(".pl-05",{opacity:0}, {scale:1, opacity:1, x:-200, duration:1,ease: "power2.inOut"});
pink2.fromTo("#text-sec3",{opacity:0}, {opacity:1, y:-20, duration:1,});
pink2.to(".pl-05",{duration:1});
pink2.to(".pl-05",{y:-20, opacity:0, duration:1});
pink2.to("#text-sec3",{y:-20, opacity:0, duration:1});


const pink3 = gsap.timeline({
  scrollTrigger:{
    scrub:1,
    pin:true,
    trigger:"#pink-sec4",
    start:"top top",
    end:"center+=1000 51%",
  },
});

pink3.fromTo(".pl-06",{opacity:0}, {scale:1, opacity:1, y:20, duration:1,ease: "power2.inOut"});
pink3.fromTo("#text-sec4",{opacity:0}, {opacity:1, y:-20, duration:1,});
pink3.to(".pl-06",{duration:1});
pink3.to(".pl-06",{y:-20, opacity:0, duration:1});
pink3.to("#text-sec4",{y:-20, opacity:0, duration:1});
pink3.fromTo(".pl-07",{opacity:0}, {scale:1, opacity:1, x:-300,duration:1,ease: "power2.inOut"});
pink3.fromTo(".pl-08",{opacity:0}, {scale:1, opacity:1, x:300,duration:1,ease: "power2.inOut"});
pink3.to(".pl-07",{y:-20, opacity:0, duration:1});
pink3.to(".pl-08",{y:20, opacity:0, duration:1});
pink3.fromTo("#cta",{opacity:0}, {scale:1, opacity:1, y:20, duration:1,ease: "power2.inOut"});


});


// 1920PX BREAKPOINT GSAP CODE ---------------------------

mm.add("(min-width: 600px) and (max-width:1919px)", () => {
  // desktop setup code here...
  const pink = gsap.timeline({
  scrollTrigger:{
    scrub:1,
    pin:true,
    pinSpacing:false,
    trigger:"#pink-sec2",
    start:"top top",
    end:"center+=2000 51%",
  },
});

pink.fromTo(".pl-02",{opacity:0}, {scale:1.4, opacity:1, x:-200, duration:1,ease: "power2.inOut"}, 0);
pink.fromTo(".pl-b3",{opacity:0,}, {opacity:1,duration:2, ease: "power2.inOut"});
pink.fromTo(".pink-wrapper-text",{opacity:0}, {opacity:1,ease: "power2.inOut", duration:1},);
pink.fromTo(".pink-wrapper-text",{opacity:1}, {opacity:0},);
pink.to(".pl-02",{scale:0.8, x:-900, y:-100, rotate:45, duration:1, ease: "power2.inOut"},);
pink.fromTo(".pink-wrapper-text-2",{opacity:0}, {opacity:1,ease: "power2.inOut", duration:1},);
pink.to(".pl-02",{rotate:60, opacity:0},"+=1");
pink.fromTo("#pink-sec2",{opacity:1,}, {opacity:0,});
pink.to(".pink-wrapper-text-2",{duration:1},);


const pink2 = gsap.timeline({
  scrollTrigger:{
    scrub:3,
    pin:true,
    trigger:"#pink-sec3",
    start:"top top",
    end:"bottom +=400",
  },
});

pink2.fromTo(".pl-05",{opacity:0}, {scale:1, opacity:1, x:-200, duration:1,ease: "power2.inOut"});
pink2.fromTo("#text-sec3",{opacity:0}, {opacity:1, y:-20, duration:1,});
pink2.to(".pl-05",{duration:1});
pink2.to(".pl-05",{y:-20, opacity:0, duration:1});
pink2.to("#text-sec3",{y:-20, opacity:0, duration:1});


const pink3 = gsap.timeline({
  scrollTrigger:{
    scrub:1,
    pin:true,
    trigger:"#pink-sec4",
    start:"top top",
    end:"center+=1000 51%",
  },
});

pink3.fromTo(".pl-06",{opacity:0}, {scale:1, opacity:1, y:20, duration:1,ease: "power2.inOut"});
pink3.fromTo("#text-sec4",{opacity:0}, {opacity:1, y:-20, duration:1,});
pink3.to(".pl-06",{duration:1});
pink3.to(".pl-06",{y:-20, opacity:0, duration:1});
pink3.to("#text-sec4",{y:-20, opacity:0, duration:1});
pink3.fromTo(".pl-07",{opacity:0}, {scale:1, opacity:1, x:-300,duration:1,ease: "power2.inOut"});
pink3.fromTo(".pl-08",{opacity:0}, {scale:1, opacity:1, x:300,duration:1,ease: "power2.inOut"});
pink3.to(".pl-07",{y:-20, opacity:0, duration:1});
pink3.to(".pl-08",{y:20, opacity:0, duration:1});
pink3.fromTo("#cta",{opacity:0}, {scale:1, opacity:1, y:20, duration:1,ease: "power2.inOut"});


});

// MOBILE GSAP CODE ---------------------------

mm.add("(max-width: 599px)", () => {
  // mobile setup code here...

  const pink = gsap.timeline({
  scrollTrigger:{
    scrub:1,
    pin:true,
    pinSpacing:false,
    trigger:"#pink-sec2",
    start:"top top",
    end:"center+=2000 51%",
  },
});

pink.fromTo(".pl-02",{opacity:0}, {scale:1.4, opacity:1, x:-240, duration:1,ease: "power2.inOut"}, 0);
pink.fromTo(".pl-b3",{opacity:0,}, {opacity:1,duration:2, ease: "power2.inOut"});
pink.fromTo(".pink-wrapper-text",{opacity:0}, {opacity:1,ease: "power2.inOut", duration:1},);
pink.fromTo(".pink-wrapper-text",{opacity:1}, {opacity:0},);
pink.to(".pl-02",{y:100, rotate:45, duration:1, ease: "power2.inOut"},);
pink.fromTo(".pink-wrapper-text-2",{opacity:0}, {opacity:1,ease: "power2.inOut", duration:1},);
pink.to(".pl-02",{rotate:60, opacity:0},"+=1");
pink.fromTo("#pink-sec2",{opacity:1,}, {opacity:0,});
pink.to(".pink-wrapper-text-2",{duration:1},);
pink.to("#pink-sec2",{opacity:0, duration:1},);


const pink2 = gsap.timeline({
  scrollTrigger:{
    scrub:3,
    pin:true,
    trigger:"#pink-sec3",
    start:"top top",
    end:"bottom +=400",
  },
});

pink2.fromTo(".pl-05",{opacity:0}, {scale:1, opacity:1,duration:1,ease: "power2.inOut"});
pink2.fromTo("#text-sec3",{opacity:0}, {opacity:1, y:-20, duration:1,});
pink2.to(".pl-05",{duration:1});
pink2.to(".pl-05",{y:-20, opacity:0, duration:1});
pink2.to("#text-sec3",{y:-20, opacity:0, duration:1});


const pink3 = gsap.timeline({
  scrollTrigger:{
    scrub:1,
    pin:true,
    trigger:"#pink-sec4",
    start:"top top",
    end:"center+=1000 51%",
  },
});

pink3.fromTo(".pl-06",{opacity:0}, {scale:1, opacity:1, y:20, duration:1,ease: "power2.inOut"});
pink3.fromTo("#text-sec4",{opacity:0}, {opacity:1, y:-20, duration:1,});
pink3.to(".pl-06",{duration:1});
pink3.to(".pl-06",{opacity:0, duration:1});
pink3.to("#text-sec4",{y:-20, opacity:0, duration:1});
pink3.fromTo(".pl-07",{opacity:0}, {scale:1, opacity:1, duration:1,ease: "power2.inOut"});
pink3.to(".pl-07",{y:-20, opacity:0, duration:1});
pink3.fromTo(".pl-08",{opacity:0}, {scale:1, opacity:1, duration:1,ease: "power2.inOut"});
pink3.to(".pl-08",{y:20, opacity:0, duration:1});
pink3.fromTo("#cta",{opacity:0}, {scale:1, opacity:1, y:20, duration:1,ease: "power2.inOut"});

});