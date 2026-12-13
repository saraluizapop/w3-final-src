import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";

gsap.registerPlugin(ScrollTrigger, TextPlugin);

export function initAnimations() {
  // 1. Parallaxe 5 couches bloquée (pinned) jusqu'à la fin de l'animation
  if (document.querySelector("#parallaxe")) {
    if (document.querySelector(".hero-anim")) {
      const tlIntro = gsap.timeline({ defaults: { ease: "power3.out" } });
      tlIntro.from(".hero-anim", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
      });
    }

    const tlParallaxe = gsap.timeline({
      scrollTrigger: {
        trigger: "#parallaxe",
        start: "top top",
        end: "+=1200",
        scrub: 1,
        pin: true,
      },
    });

    tlParallaxe
      .to(".parallax-ciel", { yPercent: 20, ease: "none" }, 0)
      .to(".parallax-sol", { yPercent: 12, ease: "none" }, 0)
      .to(".parallax-plantes", { yPercent: 6, ease: "none" }, 0)
      .to(".parallax-arbres", { yPercent: 2, ease: "none" }, 0)
      .to(".parallax-licorne", { yPercent: -10, ease: "none" }, 0);

    if (document.querySelector(".parallax-texte")) {
      tlParallaxe.to(
        ".parallax-texte",
        { yPercent: 30, opacity: 0, ease: "none" },
        0,
      );
    }
  }

  // 2. Apparition de la carte itch.io au scroll (ScrollTrigger #2)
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

  // 3. Effet d'écriture déclenché seulement quand on scroll dessus (TextPlugin)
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
