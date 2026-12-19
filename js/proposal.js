/**
 * The Vault password panel, Ring Box Proposal, full-screen celebration canvas,
 * sound, and keepsake download.
 */
(function () {
  const cfg = window.BIRTHDAY_CONFIG;
  if (!cfg) return;

  // Vault Elements
  const vaultCard = document.getElementById("vaultCard");
  const vaultTitle = document.getElementById("vaultTitle");
  const vaultSubtitle = document.getElementById("vaultSubtitle");
  const vaultPinDisplay = document.getElementById("vaultPinDisplay");
  const vaultKeypad = document.getElementById("vaultKeypad");
  const vaultBackspaceBtn = document.getElementById("vaultBackspaceBtn");
  const vaultClearBtn = document.getElementById("vaultClearBtn");
  const vaultUnlockBtn = document.getElementById("vaultUnlockBtn");
  const vaultFeedback = document.getElementById("vaultFeedback");
  const vaultHintBtn = document.getElementById("vaultHintBtn");

  // Proposal & Celebration Elements
  const proposalCard = document.getElementById("proposalCard");
  const yesBtn = document.getElementById("proposalYesBtn");
  const noBtn = document.getElementById("proposalNoBtn");
  const gentleNoBox = document.getElementById("gentleNoBox");
  const overlay = document.getElementById("celebrationOverlay");
  const canvas = document.getElementById("celebrationCanvas");
  const ctx = canvas.getContext("2d");
  const saveBtn = document.getElementById("saveMomentBtn");
  const soundToggleBtn = document.getElementById("celebSoundToggleBtn");
  const navMusicBtn = document.getElementById("proposalNavMusicBtn");

  let enteredCode = "";
  let animRunning = false;
  let soundEnabled = true;
  let fireworkInterval = null;

  const fireworks = [];
  const sparks = [];
  const hearts = [];
  const petals = [];
  const stars = [];

  /* ---------- THE VAULT LOGIC ---------- */
  function renderPinDots() {
    vaultPinDisplay.innerHTML = "";
    if (!enteredCode.length) {
      const placeholder = document.createElement("span");
      placeholder.className = "vault-placeholder";
      placeholder.textContent = "• ".repeat(Math.max(4, String(cfg.vault.secretCode).length)).trim();
      vaultPinDisplay.appendChild(placeholder);
      return;
    }
    for (let i = 0; i < enteredCode.length; i++) {
      const dot = document.createElement("span");
      dot.className = "vault-dot";
      vaultPinDisplay.appendChild(dot);
    }
  }

  function appendDigit(d) {
    const maxLen = Math.max(10, String(cfg.vault.secretCode).length + 2);
    if (enteredCode.length >= maxLen) return;
    enteredCode += String(d);
    vaultFeedback.textContent = "";
    renderPinDots();
  }

  function backspaceDigit() {
    enteredCode = enteredCode.slice(0, -1);
    vaultFeedback.textContent = "";
    renderPinDots();
  }

  function clearDigits() {
    enteredCode = "";
    vaultFeedback.textContent = "";
    renderPinDots();
  }

  function attemptUnlock() {
    const expected = String(cfg.vault.secretCode || "").trim();
    if (enteredCode === expected) {
      vaultFeedback.textContent = "";
      vaultCard.classList.add("hidden-stage");
      proposalCard.classList.remove("hidden-stage");
      return;
    }
    vaultPinDisplay.classList.remove("shake");
    void vaultPinDisplay.offsetWidth;
    vaultPinDisplay.classList.add("shake");
    vaultFeedback.textContent = "Wrong secret date, try again ♡";
  }

  function initVault() {
    const vCfg = cfg.vault || {
      title: "The Vault",
      subtitle: "Enter secret date",
      secretCode: "25122026",
      unlockButtonText: "UNLOCK GIFT 💝",
      hintText: "Hint: 25122026 (DDMMYYYY)"
    };
    vaultTitle.textContent = vCfg.title;
    vaultSubtitle.textContent = vCfg.subtitle;
    vaultUnlockBtn.textContent = vCfg.unlockButtonText;
    renderPinDots();

    vaultKeypad.querySelectorAll("[data-digit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        appendDigit(btn.getAttribute("data-digit"));
      });
    });

    vaultBackspaceBtn.addEventListener("click", backspaceDigit);
    vaultClearBtn.addEventListener("click", clearDigits);
    vaultUnlockBtn.addEventListener("click", attemptUnlock);

    vaultHintBtn.addEventListener("click", () => {
      vaultFeedback.textContent = vCfg.hintText;
    });

    // Support physical keyboard entry while Vault is visible
    document.addEventListener("keydown", (e) => {
      if (vaultCard.classList.contains("hidden-stage")) return;
      if (/^[0-9]$/.test(e.key)) {
        appendDigit(e.key);
      } else if (e.key === "Backspace") {
        backspaceDigit();
      } else if (e.key === "Escape") {
        clearDigits();
      } else if (e.key === "Enter") {
        attemptUnlock();
      }
    });
  }

  /* ---------- AUDIO & CELEBRATION OVERLAY ---------- */
  function initProposalAudio() {
    const celebSrc =
      (cfg.audio && cfg.audio.celebrationSong && cfg.audio.celebrationSong.src) ||
      (cfg.audio && cfg.audio.playlist && cfg.audio.playlist[0] && cfg.audio.playlist[0].src);
    if (celebSrc) {
      window.RomanticAudio.setTrack(celebSrc, false);
    }
    if (navMusicBtn) {
      navMusicBtn.addEventListener("click", () => {
        window.RomanticAudio.toggle();
      });
    }
  }

  function resizeCelebrationCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seedEnvironment() {
    stars.length = 0;
    hearts.length = 0;
    petals.length = 0;

    for (let i = 0; i < 60; i++) {
      stars.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight * 0.72,
        r: 0.8 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2
      });
    }
    for (let i = 0; i < 20; i++) {
      hearts.push({
        x: Math.random() * window.innerWidth,
        y: window.innerHeight + Math.random() * 200,
        vy: 0.9 + Math.random() * 1.2,
        vx: (Math.random() - 0.5) * 0.6,
        size: 14 + Math.random() * 14,
        alpha: 0.45 + Math.random() * 0.45
      });
    }
    for (let i = 0; i < 24; i++) {
      petals.push({
        x: Math.random() * window.innerWidth,
        y: -Math.random() * window.innerHeight,
        vy: 1.0 + Math.random() * 1.4,
        vx: (Math.random() - 0.5) * 0.9,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.05,
        size: 7 + Math.random() * 5
      });
    }
  }

  function launchFirework() {
    const startX = window.innerWidth * (0.14 + Math.random() * 0.72);
    fireworks.push({
      x: startX,
      y: window.innerHeight * 0.85,
      targetY: window.innerHeight * (0.14 + Math.random() * 0.34),
      vy: -(6.5 + Math.random() * 2.5),
      color: Math.random() > 0.32 ? "#FFD97D" : "#FFB6D5"
    });
  }

  function explodeFirework(x, y, baseColor) {
    const palette = [baseColor, "#FFF3B0", "#FFB6D5", "#FF7FB8", "#FFE18C"];
    const count = 42;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
      const speed = 1.6 + Math.random() * 3.8;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        g: 0.045,
        alpha: 1,
        radius: 1.8 + Math.random() * 2.2,
        color: palette[i % palette.length]
      });
    }
  }

  function tickCelebration(time) {
    if (!animRunning) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);

    stars.forEach((s) => {
      const a = 0.35 + 0.55 * Math.sin(time * 0.002 + s.phase);
      ctx.fillStyle = `rgba(255, 245, 250, ${a.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    for (let i = fireworks.length - 1; i >= 0; i--) {
      const f = fireworks[i];
      f.y += f.vy;
      ctx.fillStyle = f.color;
      ctx.beginPath();
      ctx.arc(f.x, f.y, 2.8, 0, Math.PI * 2);
      ctx.fill();

      if (f.y <= f.targetY) {
        explodeFirework(f.x, f.y, f.color);
        fireworks.splice(i, 1);
      }
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vy += sp.g;
      sp.vx *= 0.985;
      sp.alpha -= 0.013;
      if (sp.alpha <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = sp.alpha;
      ctx.fillStyle = sp.color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = sp.color;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    hearts.forEach((ht) => {
      ht.y -= ht.vy;
      ht.x += ht.vx + Math.sin(time * 0.002 + ht.y * 0.02) * 0.35;
      if (ht.y < -30) {
        ht.y = h + 30;
        ht.x = Math.random() * w;
      }
      ctx.save();
      ctx.globalAlpha = ht.alpha;
      ctx.fillStyle = "#FF8EC0";
      ctx.font = `${ht.size}px sans-serif`;
      ctx.fillText("♥", ht.x, ht.y);
      ctx.restore();
    });

    petals.forEach((pt) => {
      pt.y += pt.vy;
      pt.x += pt.vx + Math.sin(time * 0.0015 + pt.y * 0.01) * 0.5;
      pt.rot += pt.vrot;
      if (pt.y > h + 25) {
        pt.y = -20;
        pt.x = Math.random() * w;
      }
      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(pt.rot);
      ctx.fillStyle = "rgba(255, 182, 213, 0.85)";
      ctx.beginPath();
      ctx.ellipse(0, 0, pt.size, pt.size * 0.58, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    requestAnimationFrame(tickCelebration);
  }

  function startCelebration() {
    overlay.classList.add("active");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    resizeCelebrationCanvas();
    seedEnvironment();
    animRunning = true;

    const celebSrc =
      (cfg.audio && cfg.audio.celebrationSong && cfg.audio.celebrationSong.src) ||
      (cfg.audio && cfg.audio.playlist && cfg.audio.playlist[0] && cfg.audio.playlist[0].src);
    if (celebSrc) {
      window.RomanticAudio.setTrack(celebSrc, soundEnabled);
    }

    launchFirework();
    setTimeout(launchFirework, 320);
    setTimeout(launchFirework, 640);
    fireworkInterval = setInterval(launchFirework, 1100);
    requestAnimationFrame(tickCelebration);
  }

  function downloadMomentCard() {
    const c = document.createElement("canvas");
    c.width = 1200;
    c.height = 1600;
    const g = c.getContext("2d");

    const bg = g.createLinearGradient(0, 0, 0, 1600);
    bg.addColorStop(0, "#2A153E");
    bg.addColorStop(0.45, "#692B75");
    bg.addColorStop(0.82, "#C95D98");
    bg.addColorStop(1, "#FCE4F1");
    g.fillStyle = bg;
    g.fillRect(0, 0, 1200, 1600);

    const centers = [
      [250, 290, 130],
      [940, 260, 150],
      [600, 200, 110]
    ];
    centers.forEach(([cx, cy, rad]) => {
      for (let i = 0; i < 36; i++) {
        const a = (Math.PI * 2 * i) / 36;
        const r = rad * (0.55 + (i % 3) * 0.22);
        g.strokeStyle = i % 2 === 0 ? "rgba(255, 224, 130, 0.78)" : "rgba(255, 182, 213, 0.75)";
        g.lineWidth = 3;
        g.beginPath();
        g.moveTo(cx, cy);
        g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
        g.stroke();
      }
    });

    g.fillStyle = "rgba(255, 249, 252, 0.94)";
    g.beginPath();
    g.roundRect(120, 420, 960, 860, 56);
    g.fill();

    g.strokeStyle = "#FFB6D5";
    g.lineWidth = 5;
    g.stroke();

    g.fillStyle = "#F42D83";
    g.font = "bold 92px sans-serif";
    g.textAlign = "center";
    g.fillText("💖 💍 💖", 600, 580);

    g.fillStyle = "#30213E";
    g.font = "bold 88px Georgia, serif";
    g.fillText("Yayyyy!", 600, 720);
    g.fillStyle = "#F42D83";
    g.font = "bold 66px Georgia, serif";
    g.fillText("Our Forever Begins! ♾️❤️", 600, 825);

    g.fillStyle = "#634D73";
    g.font = "36px sans-serif";
    g.fillText("You just made me the happiest person in the world!", 600, 945);

    g.fillStyle = "#30213E";
    g.font = "italic 34px Georgia, serif";
    g.fillText(cfg.keepsake.title, 600, 1065);

    const today = new Date().toLocaleDateString(undefined, {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    g.fillStyle = "#8B6F9C";
    g.font = "28px sans-serif";
    g.fillText(`${today} • ${cfg.senderName} ♡`, 600, 1175);

    const link = document.createElement("a");
    link.download = "our-forever-moment.png";
    link.href = c.toDataURL("image/png");
    link.click();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initVault();
    initProposalAudio();

    yesBtn.addEventListener("click", () => {
      startCelebration();
    });

    noBtn.addEventListener("click", () => {
      gentleNoBox.classList.add("visible");
      gentleNoBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    soundToggleBtn.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      soundToggleBtn.textContent = soundEnabled ? "🔊 Sound On" : "🔇 Sound Off";
      if (!soundEnabled) {
        window.RomanticAudio.pause();
      } else {
        window.RomanticAudio.play();
      }
    });

    saveBtn.addEventListener("click", downloadMomentCard);

    window.addEventListener("resize", () => {
      if (animRunning) resizeCelebrationCanvas();
    });
  });
})();
