/**
 * Homepage interactivity powered by window.BIRTHDAY_CONFIG.
 */
(function () {
  const cfg = window.BIRTHDAY_CONFIG;
  if (!cfg) return;

  let currentReasonIndex = 0;
  let autoReasonTimer = null;
  let currentTrackIndex = 0;
  let currentMemoryIndex = 0;
  let filteredMemories = [];
  let reelTimer = null;
  let resumePlaylistAfterVideo = false;

  function formatTime(secs) {
    if (!Number.isFinite(secs) || secs < 0) return "0:00";
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  function hydrateHero() {
    document.getElementById("heroLine1").textContent = cfg.hero.headlineLine1;
    document.getElementById("heroLine2").textContent = cfg.hero.headlineLine2;
    document.getElementById("heroDesc").textContent = cfg.hero.description;

    const heroImg = document.getElementById("heroPolaroidImg");
    heroImg.src = cfg.hero.polaroidImage;
    window.RomanticUI.attachImageFallback(heroImg);
    document.getElementById("heroPolaroidCaption").textContent = cfg.hero.polaroidCaption;
    document.getElementById("heroReasonsTitle").textContent = cfg.hero.reasonsTitle;

    const checklist = document.getElementById("heroReasonsChecklist");
    checklist.innerHTML = "";
    cfg.hero.reasonsList.forEach((reason) => {
      const li = document.createElement("li");
      li.className = "checked";
      li.setAttribute("role", "button");
      li.setAttribute("tabindex", "0");
      li.innerHTML = `<span class="reason-check-box" aria-hidden="true">✓</span><span>${reason}</span>`;
      const toggleItem = () => {
        li.classList.toggle("checked");
        const box = li.querySelector(".reason-check-box");
        box.textContent = li.classList.contains("checked") ? "✓" : "";
      };
      li.addEventListener("click", toggleItem);
      li.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleItem();
        }
      });
      checklist.appendChild(li);
    });
  }

  function initLoveNote() {
    const btn = document.getElementById("heroLoveNoteBtn");
    const quoteEl = document.getElementById("heroLoveNoteQuote");
    if (!btn || !quoteEl) return;

    const notes = [
      '"Every day with you feels like my favorite gift — today we celebrate you! ♡"',
      '"You are my favorite hello, my warmest hug, and my happiest forever. ♾️"',
      '"Thank you for turning ordinary winter days into my sweetest memories. ❄️💖"',
      '"No matter how many birthdays pass, I will always choose you first. ♡"',
      '"May this year bring you all the peace, smiles, and love you give to me. ✨"'
    ];
    let idx = 0;

    btn.addEventListener("click", () => {
      idx = (idx + 1) % notes.length;
      quoteEl.style.opacity = "0.25";
      setTimeout(() => {
        quoteEl.textContent = notes[idx];
        quoteEl.style.opacity = "1";
      }, 120);
    });
  }

  function renderTimeline() {
    const wrap = document.getElementById("journeyTimeline");
    if (!wrap) return;
    wrap.innerHTML = "";

    cfg.journeyMilestones.forEach((m, index) => {
      const side = index % 2 === 0 ? "left" : "right";
      const item = document.createElement("article");
      item.className = `timeline-item ${side}`;

      item.innerHTML = `
        <span class="timeline-heart-marker" aria-hidden="true">♥</span>
        <div class="polaroid-frame timeline-polaroid">
          <div class="polaroid-photo-wrap">
            <img src="${m.image}" alt="${m.title}" loading="lazy" />
          </div>
          <div class="timeline-meta">
            <span class="timeline-chapter">${m.date}</span>
            <span style="color:#F42D83;">♡</span>
          </div>
          <h3 class="timeline-title">${m.title}</h3>
          <p class="polaroid-caption" style="text-align:left; font-size:1.25rem; margin-top:4px;">${m.caption}</p>
          <p class="timeline-note">${m.note}</p>
        </div>
      `;
      const img = item.querySelector("img");
      window.RomanticUI.attachImageFallback(img);
      wrap.appendChild(item);
    });
  }

  function renderMemories() {
    const filtersEl = document.getElementById("memoriesFilters");
    const gridEl = document.getElementById("memoriesGrid");
    if (!filtersEl || !gridEl) return;

    const categories = ["All", ...new Set(cfg.memoriesGallery.map((m) => m.category))];
    let activeCat = "All";

    function drawFilters() {
      filtersEl.innerHTML = "";
      categories.forEach((cat) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `filter-pill ${cat === activeCat ? "active" : ""}`;
        btn.textContent = cat;
        btn.addEventListener("click", () => {
          activeCat = cat;
          drawFilters();
          drawGrid();
        });
        filtersEl.appendChild(btn);
      });
    }

    function drawGrid() {
      filteredMemories =
        activeCat === "All"
          ? cfg.memoriesGallery
          : cfg.memoriesGallery.filter((m) => m.category === activeCat);

      gridEl.innerHTML = "";
      filteredMemories.forEach((mem, idx) => {
        const card = document.createElement("figure");
        card.className = "polaroid-frame memory-polaroid";
        card.setAttribute("tabindex", "0");
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `Open memory: ${mem.title}`);
        card.innerHTML = `
          <div class="polaroid-photo-wrap">
            <img src="${mem.image}" alt="${mem.title}" loading="lazy" />
          </div>
          <div class="memory-date">${mem.date} • ${mem.category}</div>
          <figcaption class="polaroid-caption">${mem.caption}</figcaption>
        `;
        const img = card.querySelector("img");
        window.RomanticUI.attachImageFallback(img);

        const open = () => openMemoryLightbox(idx);
        card.addEventListener("click", open);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });
        gridEl.appendChild(card);
      });
    }

    drawFilters();
    drawGrid();
  }

  function openMemoryLightbox(idx) {
    if (!filteredMemories.length) return;
    currentMemoryIndex = (idx + filteredMemories.length) % filteredMemories.length;
    const item = filteredMemories[currentMemoryIndex];
    const img = document.getElementById("lightboxImg");
    img.src = item.image;
    img.alt = item.title;
    window.RomanticUI.attachImageFallback(img);
    document.getElementById("lightboxTitle").textContent = item.title;
    document.getElementById("lightboxCaption").textContent = `${item.caption} (${item.date})`;
    window.RomanticUI.openModal("memoryLightboxModal");
  }

  function initLightboxControls() {
    document.getElementById("lightboxPrevBtn").addEventListener("click", () => {
      openMemoryLightbox(currentMemoryIndex - 1);
    });
    document.getElementById("lightboxNextBtn").addEventListener("click", () => {
      openMemoryLightbox(currentMemoryIndex + 1);
    });
  }

  function init100Reasons() {
    const reasons = cfg.reasons100;
    const badge = document.getElementById("reasonCounterBadge");
    const display = document.getElementById("reasonDisplayText");
    const fill = document.getElementById("reasonProgressFill");
    const drawer = document.getElementById("allReasonsDrawer");
    const listEl = document.getElementById("allReasonsList");
    const autoBtn = document.getElementById("reasonAutoBtn");

    function showReason(idx) {
      currentReasonIndex = (idx + reasons.length) % reasons.length;
      badge.textContent = `Reason #${currentReasonIndex + 1} of ${reasons.length} ♡`;
      // Retrigger reveal animation cleanly
      display.style.animation = "none";
      void display.offsetWidth;
      display.style.animation = "";
      display.textContent = `"${reasons[currentReasonIndex]}"`;
      const pct = ((currentReasonIndex + 1) / reasons.length) * 100;
      fill.style.width = `${pct}%`;
    }

    reasons.forEach((text, idx) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = `#${idx + 1}. ${text}`;
      btn.addEventListener("click", () => {
        showReason(idx);
      });
      li.appendChild(btn);
      listEl.appendChild(li);
    });

    document.getElementById("reasonPrevBtn").addEventListener("click", () => {
      showReason(currentReasonIndex - 1);
    });
    document.getElementById("reasonNextBtn").addEventListener("click", () => {
      showReason(currentReasonIndex + 1);
    });
    document.getElementById("reasonRandomBtn").addEventListener("click", () => {
      const rand = Math.floor(Math.random() * reasons.length);
      showReason(rand);
    });
    autoBtn.addEventListener("click", () => {
      if (autoReasonTimer) {
        clearInterval(autoReasonTimer);
        autoReasonTimer = null;
        autoBtn.textContent = "▶ Auto Reveal";
      } else {
        showReason(currentReasonIndex + 1);
        autoBtn.textContent = "⏸ Pause Reveal";
        autoReasonTimer = setInterval(() => {
          showReason(currentReasonIndex + 1);
        }, 3200);
      }
    });
    document.getElementById("reasonListToggleBtn").addEventListener("click", () => {
      const isOpen = drawer.classList.toggle("open");
      document.getElementById("reasonListToggleBtn").textContent = isOpen ? "✕ Hide List" : "📜 See All";
    });

    showReason(0);
  }

  function openLetterModal(badge, title, paragraphs, sign) {
    document.getElementById("letterModalBadge").textContent = badge;
    document.getElementById("letterModalTitle").textContent = title;
    const bodyEl = document.getElementById("letterModalBody");
    bodyEl.innerHTML = "";
    paragraphs.forEach((p) => {
      const para = document.createElement("p");
      para.textContent = p;
      bodyEl.appendChild(para);
    });
    document.getElementById("letterModalSign").textContent = sign;
    window.RomanticUI.openModal("letterReaderModal");
  }

  function initLetters() {
    const featured = cfg.specialBirthdayLetter;
    document.getElementById("featuredLetterTitle").textContent = featured.title;
    const fBody = document.getElementById("featuredLetterBody");
    fBody.innerHTML = `<p>${featured.greeting}</p>` +
      featured.paragraphs.map((p) => `<p>${p}</p>`).join("");
    document.getElementById("featuredLetterSign").textContent = featured.signOff;

    const grid = document.getElementById("openWhenGrid");
    grid.innerHTML = "";
    cfg.openWhenLetters.forEach((letter) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "open-when-card";
      btn.innerHTML = `
        <div>
          <div class="open-when-envelope-icon">✉️</div>
          <div class="open-when-label">${letter.label}</div>
        </div>
        <span class="open-when-cta">Open Envelope ♡ →</span>
      `;
      btn.addEventListener("click", () => {
        openLetterModal(letter.badge, letter.title, [letter.body], `With all my love, ${cfg.senderName} ♡`);
      });
      grid.appendChild(btn);
    });
  }

  function initMusicPlayer() {
    const tracks = cfg.audio.playlist;
    const bgOpen = cfg.audio.backgroundOpening;
    const playerCard = document.getElementById("songPlayerCard");
    const coverImg = document.getElementById("playerCoverImg");
    const trackNum = document.getElementById("playerTrackNum");
    const titleEl = document.getElementById("playerSongTitle");
    const artistEl = document.getElementById("playerSongArtist");
    const playBtn = document.getElementById("playerPlayBtn");
    const prevBtn = document.getElementById("playerPrevBtn");
    const nextBtn = document.getElementById("playerNextBtn");
    const seekSlider = document.getElementById("playerSeekSlider");
    const curTimeEl = document.getElementById("playerCurrentTime");
    const totTimeEl = document.getElementById("playerTotalTime");
    const volSlider = document.getElementById("playerVolumeSlider");
    const navToggle = document.getElementById("navMusicToggle");
    let playlistLoaded = false;

    function renderTrackMeta(idx) {
      currentTrackIndex = (idx + tracks.length) % tracks.length;
      const track = tracks[currentTrackIndex];
      coverImg.src = track.cover;
      window.RomanticUI.attachImageFallback(coverImg);
      trackNum.textContent = `Track ${currentTrackIndex + 1}/${tracks.length}`;
      titleEl.textContent = track.title;
      artistEl.textContent = track.artist;
      seekSlider.value = 0;
      curTimeEl.textContent = "0:00";
      totTimeEl.textContent = "0:00";
      return track;
    }

    function loadTrack(idx, autoPlay = false) {
      playlistLoaded = true;
      const track = renderTrackMeta(idx);
      window.RomanticAudio.setTrack(track.src, autoPlay);
    }

    function syncPlayerUI() {
      const playingPlaylist = playlistLoaded && window.RomanticAudio.isPlaying();
      playBtn.textContent = playingPlaylist ? "⏸" : "▶";
      playerCard.classList.toggle("is-playing", playingPlaylist);
    }

    renderTrackMeta(0);

    // Start background opening song ("Tere Sang Yaara") softly at low volume on website open
    if (bgOpen && bgOpen.src) {
      const lowVol = typeof bgOpen.volume === "number" ? bgOpen.volume : 0.42;
      window.RomanticAudio.setVolume(lowVol);
      volSlider.value = String(lowVol);

      let gateOverlay = null;
      const showWelcomeGate = () => {
        if (gateOverlay || playlistLoaded || window.RomanticAudio.isPlaying()) return;
        gateOverlay = document.createElement("div");
        gateOverlay.id = "welcomeGateOverlay";
        gateOverlay.className = "welcome-gate-overlay open";
        gateOverlay.innerHTML = `
          <div class="welcome-gate-card">
            <div style="font-size:2.8rem; margin-bottom:10px;">🎁💖</div>
            <h2 class="welcome-gate-title">Happy Birthday My Love ♡</h2>
            <p class="welcome-gate-sub">A special surprise with music is waiting for you...</p>
            <button type="button" class="btn btn-primary" id="welcomeEnterBtn" style="width:100%;">
              Tap to Open Your Gift 🎵✨
            </button>
          </div>
        `;
        document.body.appendChild(gateOverlay);

        const enterSite = () => {
          window.RomanticAudio.setTrack(bgOpen.src, true).then((started) => {
            syncPlayerUI();
            if (gateOverlay) {
              gateOverlay.classList.remove("open");
              setTimeout(() => {
                if (gateOverlay && gateOverlay.parentNode) gateOverlay.remove();
              }, 350);
            }
            if (started || window.RomanticAudio.isPlaying()) {
              cleanupUnlockListeners();
            }
          });
        };

        gateOverlay.addEventListener("click", enterSite);
      };

      const cleanupUnlockListeners = () => {
        document.removeEventListener("click", startBgOnFirstInteraction, true);
        document.removeEventListener("touchend", startBgOnFirstInteraction, true);
        document.removeEventListener("keydown", startBgOnFirstInteraction, true);
      };

      const startBgOnFirstInteraction = (e) => {
        if (playlistLoaded || window.RomanticAudio.isPlaying()) {
          if (gateOverlay) gateOverlay.classList.remove("open");
          cleanupUnlockListeners();
          return;
        }
        if (
          e.target &&
          e.target.closest("#songPlayerCard, #navMusicToggle, #surpriseCardVideo, #surpriseCardPlaylist")
        ) {
          if (gateOverlay) gateOverlay.classList.remove("open");
          cleanupUnlockListeners();
          return;
        }
        window.RomanticAudio.setTrack(bgOpen.src, true).then((started) => {
          syncPlayerUI();
          if (started || window.RomanticAudio.isPlaying()) {
            if (gateOverlay) gateOverlay.classList.remove("open");
            cleanupUnlockListeners();
          }
        });
      };

      document.addEventListener("click", startBgOnFirstInteraction, true);
      document.addEventListener("touchend", startBgOnFirstInteraction, true);
      document.addEventListener("keydown", startBgOnFirstInteraction, true);

      window.RomanticAudio.setTrack(bgOpen.src, true).then((started) => {
        syncPlayerUI();
        if (started || window.RomanticAudio.isPlaying()) {
          cleanupUnlockListeners();
        } else {
          // Browser blocked unmuted autoplay -> show 1-tap gift curtain so music starts immediately!
          showWelcomeGate();
        }
      });
    } else {
      loadTrack(0, false);
    }

    playBtn.addEventListener("click", () => {
      if (!playlistLoaded) {
        if (Number(volSlider.value) <= 0.45) {
          window.RomanticAudio.setVolume(0.65);
          volSlider.value = "0.65";
        }
        loadTrack(currentTrackIndex, true);
        setTimeout(syncPlayerUI, 80);
        return;
      }
      window.RomanticAudio.toggle().then(syncPlayerUI);
    });

    navToggle.addEventListener("click", () => {
      window.RomanticAudio.toggle().then(syncPlayerUI);
    });

    prevBtn.addEventListener("click", () => {
      loadTrack(currentTrackIndex - 1, true);
      setTimeout(syncPlayerUI, 80);
    });

    nextBtn.addEventListener("click", () => {
      loadTrack(currentTrackIndex + 1, true);
      setTimeout(syncPlayerUI, 80);
    });

    volSlider.addEventListener("input", (e) => {
      window.RomanticAudio.setVolume(e.target.value);
    });

    document.querySelectorAll("[data-mute-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.RomanticAudio.toggleMute();
      });
    });

    seekSlider.addEventListener("input", (e) => {
      if (!playlistLoaded) return;
      const audioEl = window.RomanticAudio.el;
      if (audioEl.duration) {
        audioEl.currentTime = (Number(e.target.value) / 100) * audioEl.duration;
      }
    });

    window.RomanticAudio.el.addEventListener("timeupdate", () => {
      if (!playlistLoaded) return;
      const audioEl = window.RomanticAudio.el;
      curTimeEl.textContent = formatTime(audioEl.currentTime);
      if (audioEl.duration) {
        totTimeEl.textContent = formatTime(audioEl.duration);
        seekSlider.value = String((audioEl.currentTime / audioEl.duration) * 100);
      }
    });

    window.RomanticAudio.el.addEventListener("loadedmetadata", () => {
      if (!playlistLoaded) return;
      totTimeEl.textContent = formatTime(window.RomanticAudio.el.duration);
    });

    window.RomanticAudio.el.addEventListener("play", syncPlayerUI);
    window.RomanticAudio.el.addEventListener("pause", syncPlayerUI);
  }

  function populateSurpriseConfetti() {
    const layer = document.getElementById("surpriseConfettiLayer");
    if (!layer || layer.dataset.filled) return;
    layer.dataset.filled = "1";
    const colors = ["#F42D83", "#FFB6D5", "#DCCBFF", "#FFE18C", "#FF85B9"];
    for (let i = 0; i < 22; i++) {
      const dot = document.createElement("span");
      dot.className = "modal-confetti-dot";
      dot.style.left = `${(i * 4.5 + (i % 3) * 2) % 94}%`;
      dot.style.top = `${(i * 13 + 6) % 90}%`;
      dot.style.background = colors[i % colors.length];
      dot.style.animationDelay = `${(i % 5) * 0.45}s`;
      if (i % 3 === 0) dot.style.borderRadius = "50%";
      layer.appendChild(dot);
    }
  }

  function openVideoMessageModal() {
    const container = document.getElementById("videoPlayerContainer");
    const vCfg = cfg.videoMessage;
    document.getElementById("videoModalTitle").textContent = vCfg.title;
    if (reelTimer) {
      clearInterval(reelTimer);
      reelTimer = null;
    }

    if (vCfg.videoSrc) {
      container.innerHTML = `
        <video controls playsinline style="width:100%; border-radius:20px; max-height:60vh; background:#FCE4F1;">
          <source src="${vCfg.videoSrc}" type="video/mp4" />
        </video>
      `;
    } else {
      const slides = cfg.memoriesGallery.map((m, i) => ({
        img: m.image,
        caption: vCfg.captions[i % vCfg.captions.length]
      }));
      let idx = 0;
      container.innerHTML = `
        <div class="video-reel-stage">
          <img id="reelSlideImg" src="${slides[0].img}" alt="Birthday memory reel" />
          <div class="video-reel-caption-bar" id="reelSlideCaption">${slides[0].caption}</div>
        </div>
        <div style="display:flex; justify-content:center; flex-wrap:wrap; gap:10px; margin-top:10px;">
          <button type="button" class="btn btn-soft" id="reelPrevBtn">← Prev Scene</button>
          <button type="button" class="btn btn-soft" id="reelAudioBtn">⏸ Pause Music</button>
          <button type="button" class="btn btn-soft" id="reelNextBtn">Next Scene →</button>
        </div>
      `;
      const imgEl = document.getElementById("reelSlideImg");
      const capEl = document.getElementById("reelSlideCaption");
      const reelAudioBtn = document.getElementById("reelAudioBtn");
      window.RomanticUI.attachImageFallback(imgEl);

      if (vCfg.audioSrc) {
        resumePlaylistAfterVideo = window.RomanticAudio.isPlaying();
        window.RomanticAudio.setTrack(vCfg.audioSrc, true).then(() => {
          reelAudioBtn.textContent = window.RomanticAudio.isPlaying() ? "⏸ Pause Music" : "▶ Play Music";
        });
        reelAudioBtn.addEventListener("click", () => {
          window.RomanticAudio.toggle().then(() => {
            reelAudioBtn.textContent = window.RomanticAudio.isPlaying() ? "⏸ Pause Music" : "▶ Play Music";
          });
        });
      } else {
        reelAudioBtn.style.display = "none";
      }

      const showSlide = (nextIdx) => {
        idx = (nextIdx + slides.length) % slides.length;
        imgEl.style.opacity = "0.2";
        setTimeout(() => {
          imgEl.src = slides[idx].img;
          capEl.textContent = slides[idx].caption;
          imgEl.style.opacity = "1";
        }, 220);
      };

      document.getElementById("reelPrevBtn").addEventListener("click", () => showSlide(idx - 1));
      document.getElementById("reelNextBtn").addEventListener("click", () => showSlide(idx + 1));
      reelTimer = setInterval(() => showSlide(idx + 1), 3600);
    }

    window.RomanticUI.openModal("videoMessageModal");
  }

  function initSurpriseModalAndEnvelope() {
    populateSurpriseConfetti();

    const openSurprise = () => {
      window.RomanticUI.openModal("surpriseModal");
    };

    document.querySelectorAll("[data-open-surprise]").forEach((btn) => {
      btn.addEventListener("click", openSurprise);
    });

    const envBtn = document.getElementById("birthdayEnvelopeBtn");
    if (envBtn) {
      envBtn.addEventListener("click", () => {
        envBtn.classList.add("opened");
        setTimeout(() => {
          window.location.href = "proposal.html";
        }, 380);
      });
    }

    // 5 Interactive Surprise Cards
    document.getElementById("surpriseCardLetter").addEventListener("click", () => {
      window.RomanticUI.closeModal("surpriseModal");
      const f = cfg.specialBirthdayLetter;
      openLetterModal("💌 Special Letter", f.title, [f.greeting, ...f.paragraphs], f.signOff);
    });

    document.getElementById("surpriseCardMemories").addEventListener("click", () => {
      window.RomanticUI.closeModal("surpriseModal");
      document.getElementById("memories").scrollIntoView({ behavior: "smooth" });
    });

    document.getElementById("surpriseCardPlaylist").addEventListener("click", () => {
      window.RomanticUI.closeModal("surpriseModal");
      document.getElementById("our-song").scrollIntoView({ behavior: "smooth" });
      document.getElementById("playerPlayBtn").click();
    });

    document.getElementById("surpriseCardVideo").addEventListener("click", () => {
      window.RomanticUI.closeModal("surpriseModal");
      openVideoMessageModal();
    });

    window.addEventListener("modal:closed", (e) => {
      if (e.detail && e.detail.id === "videoMessageModal") {
        if (reelTimer) {
          clearInterval(reelTimer);
          reelTimer = null;
        }
        if (cfg.videoMessage && cfg.videoMessage.audioSrc) {
          const track = cfg.audio.playlist[currentTrackIndex];
          window.RomanticAudio.pause();
          if (track) {
            window.RomanticAudio.setTrack(track.src, resumePlaylistAfterVideo);
          }
          resumePlaylistAfterVideo = false;
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateHero();
    initLoveNote();
    renderTimeline();
    renderMemories();
    initLightboxControls();
    init100Reasons();
    initLetters();
    initMusicPlayer();
    initSurpriseModalAndEnvelope();
  });
})();
