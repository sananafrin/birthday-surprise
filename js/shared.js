/**
 * Shared UI helpers: ambient hearts & petals, navbar menu, audio controller, modals.
 */
(function () {
  function initHeaderJhalar() {
    if (document.getElementById("headerJhalar")) return;
    const container = document.createElement("div");
    container.id = "headerJhalar";
    container.className = "jhalar-garland";
    container.setAttribute("aria-hidden", "true");
    document.body.appendChild(container);

    function renderJhalar() {
      container.innerHTML = "";
      const w = window.innerWidth;
      const h = w <= 760 ? 54 : 68;
      const swagCount = w <= 480 ? 3 : w <= 900 ? 5 : 8;
      const swagWidth = w / swagCount;
      const sagDepth = w <= 760 ? 28 : 38;

      const svgNS = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("class", "jhalar-wires");
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      svg.setAttribute("preserveAspectRatio", "none");

      let d = `M 0 3`;
      for (let s = 0; s < swagCount; s++) {
        const x0 = s * swagWidth;
        const x1 = (s + 1) * swagWidth;
        const cx = (x0 + x1) / 2;
        const cy = sagDepth * 1.45;
        d += ` Q ${cx.toFixed(1)} ${cy.toFixed(1)}, ${x1.toFixed(1)} 3`;
      }
      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", d);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", "rgba(110, 74, 62, 0.55)");
      path.setAttribute("stroke-width", "1.6");
      svg.appendChild(path);
      container.appendChild(svg);

      const bulbsPerSwag = w <= 480 ? 5 : 6;
      for (let s = 0; s < swagCount; s++) {
        const x0 = s * swagWidth;
        const x1 = (s + 1) * swagWidth;
        const cx = (x0 + x1) / 2;
        const cy = sagDepth * 1.45;

        for (let b = 1; b < bulbsPerSwag; b++) {
          const t = b / bulbsPerSwag;
          const omt = 1 - t;
          // Quadratic Bezier point along wire
          const bx = omt * omt * x0 + 2 * omt * t * cx + t * t * x1;
          const by = omt * omt * 3 + 2 * omt * t * cy + t * t * 3;

          const bulb = document.createElement("span");
          const idx = s * bulbsPerSwag + b;
          bulb.className = "jhalar-bulb";
          if (idx % 4 === 0) bulb.classList.add("is-pink");
          if (idx % 2 === 1) bulb.classList.add("is-dim");
          bulb.style.left = `${bx.toFixed(1)}px`;
          bulb.style.top = `${(by + 3).toFixed(1)}px`;
          bulb.style.animationDelay = `${((idx * 0.27) % 2.4).toFixed(2)}s`;
          container.appendChild(bulb);
        }
      }
    }

    renderJhalar();
    let resizeDebounce = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeDebounce);
      resizeDebounce = setTimeout(renderJhalar, 140);
    });
  }

  function initAmbientLayer() {
    const layer = document.getElementById("ambientLayer");
    if (!layer) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const heartCount = 10;
    const petalCount = 10;
    const snowCount = 24;
    const heartSymbols = ["♡", "♥", "❤"];
    const snowSymbols = ["❄", "❅", "✦"];

    for (let i = 0; i < heartCount; i++) {
      const el = document.createElement("span");
      el.className = "ambient-particle ambient-heart";
      el.textContent = heartSymbols[i % heartSymbols.length];
      el.style.left = `${(i * 9.3 + (i % 3) * 2.4) % 96}%`;
      el.style.fontSize = `${12 + (i % 4) * 4}px`;
      el.style.animationDuration = `${11 + (i % 5) * 2.4}s`;
      el.style.animationDelay = `${-(i * 1.3)}s`;
      el.style.setProperty("--drift", `${(i % 2 === 0 ? 1 : -1) * (18 + (i % 4) * 9)}px`);
      layer.appendChild(el);
    }

    for (let i = 0; i < petalCount; i++) {
      const el = document.createElement("span");
      el.className = "ambient-particle ambient-petal";
      el.style.left = `${(i * 9.7 + 4) % 97}%`;
      el.style.width = `${10 + (i % 3) * 4}px`;
      el.style.height = `${14 + (i % 3) * 5}px`;
      el.style.animationDuration = `${10 + (i % 6) * 2.1}s`;
      el.style.animationDelay = `${-(i * 1.1)}s`;
      el.style.setProperty("--drift", `${(i % 2 === 0 ? 1 : -1) * (24 + (i % 3) * 14)}px`);
      layer.appendChild(el);
    }

    for (let i = 0; i < snowCount; i++) {
      const el = document.createElement("span");
      const isFlake = i % 3 === 0;
      el.className = `ambient-particle ${isFlake ? "ambient-snow" : "ambient-snow-dot"}`;
      if (isFlake) {
        el.textContent = snowSymbols[i % snowSymbols.length];
        el.style.fontSize = `${10 + (i % 3) * 4}px`;
      } else {
        const sz = 4 + (i % 4) * 2;
        el.style.width = `${sz}px`;
        el.style.height = `${sz}px`;
      }
      el.style.left = `${(i * 4.2 + (i % 5) * 1.7) % 98}%`;
      el.style.animationDuration = `${9 + (i % 6) * 2.2}s`;
      el.style.animationDelay = `${-(i * 0.9)}s`;
      el.style.setProperty("--drift", `${(i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 7)}px`);
      el.style.setProperty("--snow-alpha", isFlake ? "0.58" : "0.72");
      layer.appendChild(el);
    }
  }

  function initNavbar() {
    const toggleBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    if (!toggleBtn || !navLinks) return;

    toggleBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a, button").forEach((item) => {
      item.addEventListener("click", () => {
        navLinks.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (!document.querySelector(".modal-overlay.open")) {
      document.body.style.overflow = "";
    }
    window.dispatchEvent(new CustomEvent("modal:closed", { detail: { id } }));
  }

  function initModals() {
    document.querySelectorAll(".modal-overlay").forEach((overlay) => {
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) {
          closeModal(overlay.id);
        }
      });
    });

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeModal(btn.getAttribute("data-close-modal"));
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-overlay.open").forEach((m) => closeModal(m.id));
      }
    });
  }

  function createAudioController() {
    const audio = new Audio();
    audio.loop = true;
    audio.preload = "metadata";
    let targetVolume = 0.65;
    let isMuted = false;
    let currentSrc = "";
    let fadeTimer = null;

    function rampVolume(toVol, durationMs = 550) {
      if (fadeTimer) clearInterval(fadeTimer);
      const startVol = audio.volume;
      const steps = 14;
      const stepTime = durationMs / steps;
      let count = 0;
      fadeTimer = setInterval(() => {
        count++;
        const ratio = count / steps;
        audio.volume = Math.max(0, Math.min(1, startVol + (toVol - startVol) * ratio));
        if (count >= steps) {
          clearInterval(fadeTimer);
          fadeTimer = null;
        }
      }, stepTime);
    }

    function setTrack(src, autoPlay = false) {
      if (!src) return;
      if (currentSrc !== src) {
        currentSrc = src;
        audio.src = src;
        audio.load();
      }
      if (autoPlay) {
        return play();
      }
      return Promise.resolve();
    }

    function play() {
      if (!currentSrc) return Promise.resolve(false);
      const startVol = targetVolume <= 0.35 ? targetVolume : 0.08;
      audio.volume = isMuted ? 0 : startVol;
      const p = audio.play();
      if (p && typeof p.then === "function") {
        return p
          .then(() => {
            if (targetVolume > 0.35) {
              rampVolume(isMuted ? 0 : targetVolume);
            } else {
              audio.volume = isMuted ? 0 : targetVolume;
            }
            syncButtons();
            return true;
          })
          .catch(() => {
            syncButtons();
            return false;
          });
      }
      audio.volume = isMuted ? 0 : targetVolume;
      syncButtons();
      return Promise.resolve(!audio.paused);
    }

    function pause() {
      if (fadeTimer) {
        clearInterval(fadeTimer);
        fadeTimer = null;
      }
      audio.pause();
      syncButtons();
    }

    function toggle() {
      if (audio.paused) {
        return play();
      }
      pause();
      return Promise.resolve();
    }

    function setVolume(val) {
      targetVolume = Math.max(0, Math.min(1, Number(val)));
      if (!isMuted) {
        audio.volume = targetVolume;
      }
      syncButtons();
    }

    function toggleMute() {
      isMuted = !isMuted;
      audio.muted = isMuted;
      audio.volume = isMuted ? 0 : targetVolume;
      syncButtons();
      return isMuted;
    }

    function syncButtons() {
      const playing = !audio.paused && !audio.ended;
      document.querySelectorAll("[data-music-toggle]").forEach((btn) => {
        btn.classList.toggle("playing", playing && !isMuted);
        btn.setAttribute("aria-pressed", String(playing && !isMuted));
        const label = btn.querySelector("[data-music-label]");
        if (label) {
          label.textContent = playing && !isMuted ? "Playing" : "Music";
        }
      });
      document.querySelectorAll("[data-mute-toggle]").forEach((btn) => {
        btn.textContent = isMuted ? "🔇" : "🔊";
        btn.setAttribute("aria-label", isMuted ? "Unmute music" : "Mute music");
      });
    }

    audio.addEventListener("play", syncButtons);
    audio.addEventListener("pause", syncButtons);
    audio.addEventListener("ended", syncButtons);

    return {
      el: audio,
      setTrack,
      play,
      pause,
      toggle,
      setVolume,
      toggleMute,
      getCurrentSrc: () => currentSrc,
      isPlaying: () => !audio.paused,
      isMuted: () => isMuted,
      getVolume: () => targetVolume,
      syncButtons
    };
  }

  function attachImageFallback(img) {
    if (!img || img.dataset.fallbackBound) return;
    img.dataset.fallbackBound = "1";
    img.addEventListener("error", () => {
      const svg = encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FCE4F1"/>
              <stop offset="100%" stop-color="#E9DFFF"/>
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#g)"/>
          <text x="200" y="148" text-anchor="middle" font-size="44" fill="#F42D83">♡</text>
          <text x="200" y="185" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#30213E">Our Sweet Memory</text>
        </svg>`
      );
      img.src = `data:image/svg+xml;charset=utf-8,${svg}`;
    });
  }

  window.RomanticUI = {
    openModal,
    closeModal,
    attachImageFallback
  };

  window.RomanticAudio = createAudioController();

  document.addEventListener("DOMContentLoaded", () => {
    initHeaderJhalar();
    initAmbientLayer();
    initNavbar();
    initModals();
    document.querySelectorAll("img").forEach(attachImageFallback);
  });
})();
