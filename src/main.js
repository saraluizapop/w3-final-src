import "@fontsource-variable/archivo";
import "@fontsource/tangerine/400.css";
import "@fontsource/tangerine/700.css";
import "./style.css";
import PhotoSwipeLightbox from "photoswipe/lightbox";
import "photoswipe/style.css";
import { createIcons, icons } from "lucide";
import { initAnimations } from "./gsap.js";
import emailjs from "@emailjs/browser";
// email JS
const formContact = document.querySelector("#form-contact");
if (formContact) {
  const btnEnvoyer = document.querySelector("#btn-envoyer");
  const statut = document.querySelector("#contact-statut");

  emailjs.init({
    publicKey: "Y4KiuaanaAHGXG0xj",
  });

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
// Galerie PhotoSwipe
if (document.querySelector("#galerie-jeu")) {
  const lightbox = new PhotoSwipeLightbox({
    gallery: "#galerie-jeu",
    children: "a",
    pswpModule: () => import("photoswipe"),
  });
  lightbox.init();
}
// ==========================================
// 1. CODE COMMUN À TOUTES LES PAGES
// ==========================================
console.log("Chasse à la Perle prêt !");

// ==========================================
// 2. PAGE ACCUEIL (index.html)
// ==========================================
if (document.querySelector("#hero-accueil")) {
  // Animations GSAP pour index.html
}

// ==========================================
// 3. PAGE LE JEU (jeu.html)
// ==========================================
if (document.querySelector("#parallaxe")) {
  // Animations GSAP pour jeu.html
}

// ==========================================
// 4. PAGE CONTACT (contact.html)
// ==========================================
if (document.querySelector("#form-contact")) {
  // Animations ou validation pour contact.html
}

// Décommente quand tes fichiers audio seront dans src/assets/audio/ :
// import musiqueUrl from './assets/audio/musique.mp3';
// import clicUrl from './assets/audio/clic.mp3';

// 1. Initialiser les icônes Lucide
createIcons({ icons });

// 2. Thème clair (valentine) / sombre (dark) sauvegardé dans localStorage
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

// 3. Musique d'ambiance + effet sonore au clic
const btnAudio = document.querySelector("#btn-audio");
// const musique = new Audio(musiqueUrl);
// musique.loop = true;
// const sfxClic = new Audio(clicUrl);

let isPlaying = false;
if (btnAudio) {
  btnAudio.addEventListener("click", () => {
    isPlaying = !isPlaying;
    // if (isPlaying) musique.play(); else musique.pause();
    btnAudio.innerHTML = `<i data-lucide="${isPlaying ? "volume-2" : "volume-x"}" class="w-5 h-5"></i>`;
    createIcons({ icons });
  });
}

document.querySelectorAll(".sfx-click").forEach((el) => {
  el.addEventListener("click", () => {
    // sfxClic.currentTime = 0;
    // sfxClic.play();
  });
});

// 4. Lancer toutes les animations GSAP
initAnimations();
