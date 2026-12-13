import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";

gsap.registerPlugin(ScrollTrigger, TextPlugin);

export function initAnimations() {
  if (document.querySelector("#parallaxe")) {
    const tlParallaxe = gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: "#parallaxe",
          start: "top top",
          end: "+=1000",
          scrub: 1,
          pin: true,
        },
      })
      .to(".layer-ciel", { scale: 1.05 })
      .to(".layer-sol", { scale: 1.12 }, "<")
      .to(".layer-plantes", { scale: 1.22 }, "<")
      .to(".layer-troncs", { scale: 1.35 }, "<")
      .to(".layer-feuilles", { scale: 1.5 }, "<");

    if (document.querySelector(".layer-licorne")) {
      tlParallaxe.to(".layer-licorne", { scale: 1.45 }, "<");
    }
  }

  //  carte itch.io
  if (document.querySelector("#carte-itch")) {
    gsap.from("#carte-itch", {
      y: 80,
      opacity: 0,
      scale: 0.95,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#carte-itch",
        start: "top 70%",
        toggleActions: "play none none reverse",
      },
    });
  }

  // typewriter text
  const textesEcriture = document.querySelectorAll(".texte-ecriture");
  if (textesEcriture.length > 0) {
    const contenus = [];
    textesEcriture.forEach((el) => {
      contenus.push(el.textContent.trim());
      el.textContent = "";
    });

    const tlEcriture = gsap.timeline({
      scrollTrigger: {
        trigger: textesEcriture[0],
        start: "top 65%",
        once: true,
      },
    });

    textesEcriture.forEach((el, index) => {
      tlEcriture.to(el, {
        text: contenus[index],
        duration: 1.5,
        ease: "none",
      });
    });
  }
}
