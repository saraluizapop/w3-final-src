import "@fontsource-variable/archivo";
import "@fontsource/tangerine/400.css";
import "@fontsource/tangerine/700.css";
import "./style.css";
import barba from "@barba/core";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PhotoSwipeLightbox from "photoswipe/lightbox";
import "photoswipe/style.css";
import { createIcons, icons } from "lucide";
import { initAnimations } from "./gsap.js";
import emailjs from "@emailjs/browser";
import { initAudio } from "./audio.js";

// ==========================================
// 1. CODE COMMUN (ne s'exécute qu'UNE seule fois)
// ==========================================
console.log("Chasse à la Perle prêt !");

// EmailJS (initialisé une seule fois)
emailjs.init({
  publicKey: "Y4KiuaanaAHGXG0xj",
});

// Audio (musique d'ambiance + effets sonores)
initAudio();

// Thème clair (valentine) / sombre (dark) sauvegardé dans localStorage
const themeToggle = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("theme") || "valentine";
document.documentElement.setAttribute("data-theme", savedTheme);

if (themeToggle) {
  themeToggle.checked = savedTheme === "dark";
  themeToggle.addEventListener("change", (e) => {
    const newTheme = e.target.checked ? "dark" : "valentine";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  });
}

// Met à jour le lien actif dans la navbar après un changement de page
function majNavbarActive(namespace) {
  const correspondance = {
    accueil: "index.html",
    jeu: "jeu.html",
    contact: "contact.html",
  };
  const pageActuelle = correspondance[namespace];

  document.querySelectorAll("header a").forEach((lien) => {
    const href = lien.getAttribute("href") || "";
    if (pageActuelle && href.includes(pageActuelle)) {
      lien.classList.add("menu-active", "font-bold");
    } else {
      lien.classList.remove("menu-active", "font-bold");
    }
  });
}

// ==========================================
// 2. CODE SPÉCIFIQUE À CHAQUE PAGE (relancé par Barba)
// ==========================================
let lightbox = null;

function initPage() {
  // Nettoyer les anciens ScrollTriggers de la page précédente
  ScrollTrigger.getAll().forEach((st) => st.kill());

  // Réinitialiser les icônes Lucide de la nouvelle page
  createIcons({ icons });

  // Galerie PhotoSwipe (jeu.html)
  if (lightbox) {
    lightbox.destroy();
    lightbox = null;
  }
  if (document.querySelector("#galerie-jeu")) {
    lightbox = new PhotoSwipeLightbox({
      gallery: "#galerie-jeu",
      children: "a",
      pswpModule: () => import("photoswipe"),
    });
    lightbox.init();
  }

  // Formulaire de contact EmailJS (contact.html)
  const formContact = document.querySelector("#form-contact");
  if (formContact) {
    const btnEnvoyer = document.querySelector("#btn-envoyer");
    const statut = document.querySelector("#contact-statut");

    formContact.addEventListener("submit", async (e) => {
      e.preventDefault();

      btnEnvoyer.disabled = true;
      btnEnvoyer.innerHTML =
        '<span class="loading loading-spinner loading-sm"></span> Envoi en cours...';
      statut.classList.add("hidden");

      try {
        await emailjs.sendForm(
          "service_ph3iu0f",
          "template_175ms3d",
          formContact,
        );

        statut.textContent = "Merci ! Votre message a bien été envoyé.";
        statut.className = "alert alert-success text-sm";
        formContact.reset();
      } catch (erreur) {
        console.error("Erreur EmailJS :", erreur);
        statut.textContent =
          "Oups ! Une erreur s'est produite lors de l'envoi. Réessayez plus tard.";
        statut.className = "alert alert-error text-sm";
      } finally {
        btnEnvoyer.disabled = false;
        btnEnvoyer.innerHTML = "Envoyer le message";
      }
    });
  }

  // Lancer les animations GSAP de la page courante
  initAnimations();
}

// Premier chargement de la page
initPage();

// ==========================================
// 3. TRANSITIONS BARBA.JS
// ==========================================
barba.init({
  transitions: [
    {
      name: "fade-transition",
      leave(data) {
        return gsap.to(data.current.container, {
          opacity: 0,
          y: -15,
          duration: 0.35,
          ease: "power2.in",
        });
      },
      enter(data) {
        window.scrollTo(0, 0);
        return gsap.from(data.next.container, {
          opacity: 0,
          y: 15,
          duration: 0.45,
          ease: "power2.out",
        });
      },
    },
  ],
});

barba.hooks.after((data) => {
  majNavbarActive(data.next.namespace);
  initPage();
});
