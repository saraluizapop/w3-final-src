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
  // jeu
  if (document.querySelector("#page-jeu")) {
    // lapin qui saute
    if (document.querySelector("#svg-lapin")) {
      gsap.to("#svg-lapin", {
        alpha: 0.8,
        y: -14,
        scale: 1.08,
        duration: 0.7,
        ease: "power2.out",
        repeat: -1,
        yoyo: true,
      });
    }

    // cartes mechaniques

    if (document.querySelector(".carte-jeu")) {
      gsap.from(".carte-jeu", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#section-mecaniques",
          start: "top 85%",
          once: true,
        },
      });
    }

    // touches clavier
    if (document.querySelector(".touche-kbd")) {
      gsap.from(".touche-kbd", {
        scale: 0.6,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: "#section-commandes",
          start: "top 75%",
          once: true,
        },
      });
    }
  }
  // contact
  if (document.querySelector("#page-contact")) {
    const tlContact = gsap.timeline({ defaults: { ease: "power3.out" } });

    tlContact.from("#page-contact section:first-child > *", {
      y: 25,
      opacity: 0,
      duration: 0.6,
      stagger: 0.12,
    });

    tlContact.from(
      "#carte-contact",
      {
        y: 35,
        opacity: 0,
        scale: 0.97,
        duration: 0.65,
      },
      "-=0.3",
    );

    tlContact.from(
      "#form-contact .fieldset, #btn-envoyer",
      {
        y: 18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08,
      },
      "-=0.35",
    );
  }
  // flourish
  if (document.querySelector(".flourish-video")) {
    gsap.fromTo(
      ".flourish-video",
      {
        clipPath: "inset(0% 0% 100% 0%)",
        opacity: 0.3,
      },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        opacity: 0.85,
        ease: "none",
        scrollTrigger: {
          trigger: ".flourish-video",
          start: "top 85%",
          end: "bottom 55%",
          scrub: 1,
        },
      },
    );
  }
}
