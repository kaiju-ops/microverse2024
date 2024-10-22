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
tl.fromTo(".mb-01", { scale:0.3, opacity:1, delay:1}, {scale:1, opacity:0, delay:1}, "<") //child tweens will inherit the duration and from the parent timeline!
// .from(".pl-b2", { opacity:0, scale:1.4},)
// .from(".pl-b1", { opacity:0,},)
.from(".pl-01", { rotate:25, opacity:0, },)
.to(".pl-01", {y:-10, repeat:-1, yoyo:true, ease:"since.inOut"}, 0)

const intro = gsap.timeline({
  scrollTrigger:{
    scrub:2,
    ease: "power1.in",
    trigger:"#pink-intro",
    start:"top top",
    end:"bottom 35%",
  },
});

intro.to(".fade",{opacity:0});

gsap.to(".pl-b3", {
    duration: 1.5,
    y: -10,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});


const sec2 = gsap.timeline({
  scrollTrigger:{
    scrub:2,
    pin:true,
    pinSpacing:false,
    ease: "power2.inOut",
    trigger:"#pink-sec2",
    start:"top top",
    end:"bottom +=500",
  },
});

sec2.from(".pink-wrapper-text",{opacity:0,duration:2},);
sec2.from(".pl-02",{opacity:0,duration:2},);
sec2.to(".pink-wrapper-text",{opacity:0,duration:2},);
sec2.from(".pink-wrapper-text",{opacity:0,duration:2},);
sec2.to(".pl-02",{x:-400, rotate:25, scale:1.1,duration:2},"-=1");
sec2.from(".pink-wrapper-text-2", {opacity:0,duration:2},);
sec2.to("#pink-sec2", {opacity:0,duration:2},);

const sec3 = gsap.timeline({
  scrollTrigger:{
    scrub:2,
    pin:true,
    trigger:"#pink-sec3",
    start:"top top",
    end:"+=1000",
  },
});

sec3.from(".pink-wrapper-text-3", {opacity:0,duration:1});

const sec4 = gsap.timeline({
  scrollTrigger:{
    scrub:1,
    pin:true,
    trigger:"#pink-sec4",
    start:"top top",
    end:"center+=1000 51%",
  },
});

sec4.fromTo(".pl-06",{opacity:0}, {scale:1, opacity:1, y:20, duration:1,ease: "power2.inOut"});
sec4.fromTo("#text-sec4",{opacity:0}, {opacity:1, y:-20, duration:1,});
sec4.to(".pl-06",{duration:1});
sec4.to(".pl-06",{opacity:0, duration:1});
sec4.to("#text-sec4",{y:-20, opacity:0, duration:1});
sec4.fromTo(".pl-07",{opacity:0}, {scale:1, opacity:1, duration:1,ease: "power2.inOut"});
sec4.to(".pl-07",{y:-20, opacity:0, duration:1});
sec4.fromTo(".pl-08",{opacity:0}, {scale:1, opacity:1, duration:1,ease: "power2.inOut"});
sec4.to(".pl-08",{y:20, opacity:0, duration:1});
sec4.fromTo("#cta",{opacity:0}, {scale:1, opacity:1, y:20, duration:1,ease: "power2.inOut"});

const bhp1 = gsap.timeline({
  scrollTrigger:{
    scrub:2,
    pin:true,
    trigger:"#bhp-sec1",
    start:"top top",
    end:"+=2000",
  },
});

bhp1.from("#bhp-text-1", {opacity:0,duration:1});
bhp1.fromTo("#bhp-img-1",{display:'block', opacity:0, autoAlpha:0}, {display:'none', autoAlpha:1, duration:1,});
bhp1.fromTo("#bhp-img-2",{display:'none', autoAlpha:0}, {display:'block', autoAlpha:1, duration:1,});




const bhp2 = gsap.timeline({
  scrollTrigger:{
    scrub:2,
    pin:true,
    trigger:"#bhp-sec2",
    start:"top top",
    end:"center+=1000 51%",
  },
});

bhp2.fromTo("#bhp-vid1",{opacity:0, scale:1.5}, {opacity:1, scale:1, duration:1,});
bhp2.fromTo("#bhp-cta",{opacity:0}, {opacity:1, y:-20, duration:1,});
bhp2.fromTo("#bhp-vid2",{opacity:0, scale:1.5}, {opacity:1, scale:1, duration:1,});






// bhp.fromTo(".pl-06",{opacity:0}, {scale:1, opacity:1, y:20, duration:1,ease: "power2.inOut"});
// bhp.fromTo("#text-sec4",{opacity:0}, {opacity:1, y:-20, duration:1,});
// bhp.to(".pl-06",{duration:1});
// bhp.to(".pl-06",{opacity:0, duration:1});
// bhp.to("#text-sec4",{y:-20, opacity:0, duration:1});
// bhp.fromTo(".pl-07",{opacity:0}, {scale:1, opacity:1, duration:1,ease: "power2.inOut"});
// bhp.to(".pl-07",{y:-20, opacity:0, duration:1});
// bhp.fromTo(".pl-08",{opacity:0}, {scale:1, opacity:1, duration:1,ease: "power2.inOut"});
// bhp.to(".pl-08",{y:20, opacity:0, duration:1});
// bhp.fromTo("#cta",{opacity:0}, {scale:1, opacity:1, y:20, duration:1,ease: "power2.inOut"});

