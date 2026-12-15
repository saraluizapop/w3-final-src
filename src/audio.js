import musiqueUrl from "./assets/audio/vibehorn-background-music-496933.mp3";
import clicUrl from "./assets/audio/47313572-ui-sounds-pack-3-7-359721.mp3";

export function initAudio() {
  // Musique ambiance
  const musique = new Audio(musiqueUrl);
  musique.loop = true;
  musique.volume = 0.25;
  const sfxClic = new Audio(clicUrl);
  sfxClic.volume = 0.5;

  let sonActif = false;

  const btnAudio = document.querySelector("#btn-audio");
  const iconeOff = document.querySelector("#icone-son-off");
  const iconeOn = document.querySelector("#icone-son-on");

  if (btnAudio) {
    btnAudio.addEventListener("click", () => {
      sonActif = !sonActif;

      if (sonActif) {
        musique.play();
        iconeOff?.classList.add("hidden");
        iconeOn?.classList.remove("hidden");
      } else {
        musique.pause();
        iconeOff?.classList.remove("hidden");
        iconeOn?.classList.add("hidden");
      }
    });
  }

  //effet sur bouton

  const boutonsSfx = document.querySelectorAll(".sfx-clic");
  boutonsSfx.forEach((bouton) => {
    bouton.addEventListener("click", (e) => {
      sfxClic.currentTime = 0;
      sfxClic.play();

      const lien = bouton.getAttribute("href");
      if (bouton.tagName === "A" && lien && !lien.startsWith("#")) {
        e.preventDefault();
        setTimeout(() => {
          window.location.href = lien;
        }, 180);
      }
    });
  });
}
