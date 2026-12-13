import "@fontsource-variable/archivo";
import "@fontsource/tangerine/400.css";
import "@fontsource/tangerine/700.css";
import "./style.css";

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
import "@fontsource-variable/archivo";
import "@fontsource/tangerine/400.css";
import "@fontsource/tangerine/700.css";
import "./style.css";
import { createIcons, icons } from "lucide";
import { initAnimations } from "./gsap.js";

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
