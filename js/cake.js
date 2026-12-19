/**
 * Realistic interactive cake cutting & birthday song controller.
 */
(function () {
  const cfg = window.BIRTHDAY_CONFIG;
  if (!cfg) return;

  const track = document.getElementById("knifeTrack");
  const fill = document.getElementById("knifeTrackFill");
  const handle = document.getElementById("knifeHandle");
  const trackLabel = document.getElementById("knifeTrackLabel");
  const instruction = document.getElementById("knifeInstruction");

  const knifeGroup = document.getElementById("cakeKnifeGroup");
  const rightSlice = document.getElementById("cakeRightSlice");
  const innerLeft = document.getElementById("cakeInnerLeft");
  const innerRight = document.getElementById("cakeInnerRight");
  const celebrationBox = document.getElementById("cakeCelebrationBox");
  const cutAgainBtn = document.getElementById("cutAgainBtn");

  const canvas = document.getElementById("cakeEffectsCanvas");
  const ctx = canvas.getContext("2d");

  const cakePlayBtn = document.getElementById("cakePlayBtn");
  const cakeNavMusicBtn = document.getElementById("cakeNavMusicBtn");
  const cakeSongStatus = document.getElementById("cakeSongStatus");

  let progress = 0;
  let lastCrumbProgress = 0;
  let isDragging = false;
  let hasCutCompleted = false;
  let audioStartedByInteraction = false;
  const particles = [];

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function spawnCrumbs(svgX, svgY, count = 6) {
    const rect = canvas.parentElement.getBoundingClientRect();
    const px = (svgX / 640) * rect.width;
    const py = (svgY / 400) * rect.height;
    const colors = ["#5E3124", "#FFF2E6", "#FFB6D5", "#FFE082"];
    for (let i = 0; i < count; i++) {
      particles.push({
        type: "crumb",
        x: px + (Math.random() - 0.5) * 14,
        y: py + (Math.random() - 0.5) * 16,
        vx: (Math.random() - 0.5) * 2.6,
        vy: -1.4 - Math.random() * 2.2,
        g: 0.14,
        size: 2.5 + Math.random() * 3.5,
        color: colors[i % colors.length],
        alpha: 1,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.2
      });
    }
  }

  function spawnCelebrationBurst() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const colors = ["#F42D83", "#FFB6D5", "#DCCBFF", "#FFE18C", "#FF7FB8"];
    for (let i = 0; i < 65; i++) {
      const isHeart = i % 4 === 0;
      particles.push({
        type: isHeart ? "heart" : "confetti",
        x: rect.width * (0.15 + Math.random() * 0.7),
        y: rect.height * (0.18 + Math.random() * 0.3),
        vx: (Math.random() - 0.5) * 5.2,
        vy: -3.2 - Math.random() * 4.5,
        g: isHeart ? 0.04 : 0.09,
        size: isHeart ? 11 + Math.random() * 6 : 6 + Math.random() * 5,
        color: colors[i % colors.length],
        alpha: 1,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.16
      });
    }
  }

  function tickParticles() {
    const rect = canvas.parentElement.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.g;
      p.rot += p.vrot;
      p.alpha -= p.type === "crumb" ? 0.022 : 0.008;

      if (p.alpha <= 0 || p.y > rect.height + 30) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);

      if (p.type === "heart") {
        ctx.fillStyle = p.color;
        ctx.font = `${p.size}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("♥", 0, 0);
      } else if (p.type === "confetti") {
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.6);
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    requestAnimationFrame(tickParticles);
  }

  function renderCakeState(p) {
    progress = clamp(p, 0, 1);

    // Update slider visuals
    const trackRect = track.getBoundingClientRect();
    const handleWidth = handle.offsetWidth || 56;
    const maxTravel = Math.max(10, trackRect.width - handleWidth - 10);
    const leftPx = 5 + progress * maxTravel;
    handle.style.left = `${leftPx}px`;
    fill.style.width = `${leftPx + handleWidth - 5}px`;
    track.setAttribute("aria-valuenow", String(Math.round(progress * 100)));

    if (progress > 0.08) {
      trackLabel.style.opacity = String(Math.max(0, 0.72 - progress * 1.4));
    } else {
      trackLabel.style.opacity = "0.72";
    }

    // 1. Knife glides across & cuts down through the cake seam (x=368)
    let kx, ky, krot;
    if (progress <= 0.55) {
      const t = progress / 0.55;
      const e = easeOutCubic(t);
      // Enter top frosting at t~0.25 and slice straight through sponge by t=1
      kx = 135 + e * 170;
      ky = 118 + Math.sin(t * Math.PI * 0.65) * 68 + t * 24;
      krot = -18 + e * 42;
    } else {
      const t = (progress - 0.55) / 0.45;
      const e = easeOutCubic(t);
      kx = 305 + e * 165;
      ky = 210 - e * 76;
      krot = 24 - e * 36;
    }
    knifeGroup.setAttribute("transform", `translate(${kx.toFixed(1)}, ${ky.toFixed(1)}) rotate(${krot.toFixed(1)})`);

    // Emit chocolate & cream crumbs while blade slices through cake
    if (progress > 0.16 && progress < 0.72 && Math.abs(progress - lastCrumbProgress) > 0.045) {
      lastCrumbProgress = progress;
      const cutY = 172 + ((progress - 0.16) / 0.56) * 95;
      spawnCrumbs(368, cutY, 5);
    }

    // 2. Wedge slice separates cleanly and reveals inner chocolate & cream layers
    const rawSlice = clamp((progress - 0.30) / 0.70, 0, 1);
    const s = easeOutCubic(rawSlice);
    const sx = s * 56;
    const sy = s * 14;
    const srot = s * 5.2;

    rightSlice.setAttribute(
      "transform",
      `translate(${sx.toFixed(2)}, ${sy.toFixed(2)}) rotate(${srot.toFixed(2)} 395 295)`
    );

    const innerOpacity = clamp(s * 3.5, 0, 1);
    innerLeft.setAttribute("opacity", innerOpacity.toFixed(2));
    innerRight.setAttribute("opacity", innerOpacity.toFixed(2));

    // 3. Complete celebration when slice finishes separating
    if (progress >= 0.94 && !hasCutCompleted) {
      completeCut();
    }
  }

  function completeCut() {
    hasCutCompleted = true;
    progress = 1;
    renderCakeState(1);
    instruction.textContent = "Wish made & cake sliced! ♡";
    celebrationBox.classList.add("visible");
    spawnCelebrationBurst();
  }

  function resetCake() {
    hasCutCompleted = false;
    lastCrumbProgress = 0;
    celebrationBox.classList.remove("visible");
    instruction.textContent = "Slide the knife to cut the cake ♡";
    renderCakeState(0);
  }

  function ensureBirthdaySongOnInteraction() {
    if (audioStartedByInteraction) return;
    audioStartedByInteraction = true;
    window.RomanticAudio.play().then(syncCakeAudioUI);
  }

  function syncCakeAudioUI() {
    const playing = window.RomanticAudio.isPlaying() && !window.RomanticAudio.isMuted();
    cakePlayBtn.textContent = playing ? "⏸ Pause Song" : "▶ Play Song";
    cakeSongStatus.textContent = playing
      ? `🎵 Playing: ${cfg.audio.cakeSong.title}`
      : `🎵 ${cfg.audio.cakeSong.title} (Paused)`;
  }

  function initAudio() {
    window.RomanticAudio.setTrack(cfg.audio.cakeSong.src, false);

    cakePlayBtn.addEventListener("click", () => {
      audioStartedByInteraction = true;
      window.RomanticAudio.toggle().then(syncCakeAudioUI);
    });

    cakeNavMusicBtn.addEventListener("click", () => {
      audioStartedByInteraction = true;
      window.RomanticAudio.toggle().then(syncCakeAudioUI);
    });

    document.querySelectorAll("[data-mute-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        audioStartedByInteraction = true;
        window.RomanticAudio.toggleMute();
        syncCakeAudioUI();
      });
    });

    window.RomanticAudio.el.addEventListener("play", syncCakeAudioUI);
    window.RomanticAudio.el.addEventListener("pause", syncCakeAudioUI);
  }

  function updateFromClientX(clientX) {
    const rect = track.getBoundingClientRect();
    const handleWidth = handle.offsetWidth || 56;
    const minX = rect.left + 5 + handleWidth / 2;
    const maxX = rect.right - 5 - handleWidth / 2;
    const pct = clamp((clientX - minX) / Math.max(1, maxX - minX), 0, 1);
    renderCakeState(pct);
  }

  function initSlider() {
    track.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      ensureBirthdaySongOnInteraction();
      isDragging = true;
      track.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });

    track.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      updateFromClientX(e.clientX);
    });

    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      if (progress >= 0.86 && !hasCutCompleted) {
        completeCut();
      }
    };

    track.addEventListener("pointerup", endDrag);
    track.addEventListener("pointercancel", endDrag);

    // Keyboard support for accessibility
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        e.preventDefault();
        ensureBirthdaySongOnInteraction();
        renderCakeState(progress + 0.08);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        e.preventDefault();
        renderCakeState(progress - 0.08);
      }
    });

    cutAgainBtn.addEventListener("click", resetCake);
  }

  document.addEventListener("DOMContentLoaded", () => {
    resizeCanvas();
    window.addEventListener("resize", () => {
      resizeCanvas();
      renderCakeState(progress);
    });
    initAudio();
    initSlider();
    renderCakeState(0);
    requestAnimationFrame(tickParticles);
  });
})();
