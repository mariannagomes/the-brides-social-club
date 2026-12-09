(function () {
  "use strict";

  const cfg = window.CLUB_CONFIG;
  if (!cfg) {
    console.error("CLUB_CONFIG not found. Ensure js/config.js is loaded before js/script.js.");
    return;
  }

  const $ = (id) => document.getElementById(id);
  const setText = (id, value) => {
    const el = $(id);
    if (el && typeof value === "string") el.textContent = value;
  };

  /* --------------------------------------------------------------------------
     1. APPLY THEME VARIABLES & DOCUMENT METADATA
  -------------------------------------------------------------------------- */
  function applyTheme() {
    const root = document.documentElement;
    const c = cfg.theme?.colors || {};
    const f = cfg.theme?.fonts || {};

    if (c.cherryRed) root.style.setProperty("--color-cherry", c.cherryRed);
    if (c.bubblegumPink) root.style.setProperty("--color-pink", c.bubblegumPink);
    if (c.butterYellow) root.style.setProperty("--color-butter", c.butterYellow);
    if (c.warmCream) root.style.setProperty("--color-cream", c.warmCream);
    if (c.deepBurgundy) root.style.setProperty("--color-burgundy", c.deepBurgundy);
    if (c.chocolateBrown) root.style.setProperty("--color-chocolate", c.chocolateBrown);

    if (f.serifDisplay) root.style.setProperty("--font-display", f.serifDisplay);
    if (f.sansBody) root.style.setProperty("--font-sans", f.sansBody);
    if (f.scriptAccent) root.style.setProperty("--font-script", f.scriptAccent);

    document.title = `${cfg.brand.clubNameLine1} ${cfg.brand.clubNameLine2} — ${cfg.hero.brideDisplayName}`;
  }

  /* --------------------------------------------------------------------------
     2. POPULATE ALL EDITORIAL SECTIONS FROM CONFIG
  -------------------------------------------------------------------------- */
  function populateContent() {
    // 01 — Secret Club Door
    setText("door-badge", cfg.brand.doorBadge);
    setText("door-secondary-phrase", cfg.brand.secondaryPhrase);
    setText("door-name-1", cfg.brand.clubNameLine1);
    setText("door-name-2", cfg.brand.clubNameLine2);
    setText("door-tagline", cfg.brand.tagline);
    setText("door-btn-label", cfg.brand.enterButtonLabel);
    setText("nav-club-name", `${cfg.brand.clubNameLine1} ${cfg.brand.clubNameLine2}`);

    // 02 — Editorial Hero
    setText("hero-issue-caption", cfg.hero.issueCaption);
    setText("hero-date-top", cfg.hero.eventDateDisplay);
    setText("hero-headline-1", cfg.hero.headlineLine1);
    setText("hero-headline-2", cfg.hero.headlineLine2);
    setText("hero-bride-name", cfg.hero.brideDisplayName);
    setText("hero-tagline", cfg.brand.tagline);
    setText("hero-caption-name", `${cfg.hero.brideDisplayName} • EDITION 01`);

    const heroImg = $("hero-portrait-img");
    if (heroImg) {
      heroImg.src = cfg.hero.heroPortrait;
      heroImg.alt = cfg.hero.heroPortraitAlt || cfg.hero.brideDisplayName;
    }

    // 03 — The Bride's File
    const bp = cfg.brideProfile;
    setText("bride-section-label", bp.sectionLabel);
    setText("bride-section-title", bp.sectionTitle);
    setText("bride-full-name", bp.fullName);
    setText("bride-wedding-date", bp.weddingDate);
    setText("bride-fav-drink", bp.favoriteDrink);
    setText("bride-fav-song", bp.favoriteSong);
    setText("bride-bio", bp.bio);

    const profileImg = $("bride-profile-img");
    if (profileImg) {
      profileImg.src = bp.portrait;
      profileImg.alt = bp.fullName;
    }

    const factsContainer = $("bride-fun-facts");
    if (factsContainer && Array.isArray(bp.funFacts)) {
      factsContainer.innerHTML = bp.funFacts
        .map(
          (fact) => `
          <article class="fact-card">
            <span class="fact-num">${escapeHtml(fact.number)}</span>
            <h4>${escapeHtml(fact.title)}</h4>
            <p>${escapeHtml(fact.text)}</p>
          </article>`
        )
        .join("");
    }

    // 04 — Event Details (The Appointment)
    const ev = cfg.eventDetails;
    setText("event-section-label", ev.sectionLabel);
    setText("event-section-title", ev.sectionTitle);
    setText("event-date", ev.date);
    setText("event-time", ev.time);
    setText("event-venue", ev.venue);
    setText("event-address", ev.address);
    setText("event-dress-summary", ev.dressCodeSummary);
    setText("event-instructions", ev.specialInstructions);
    setText("event-maps-label", ev.mapsButtonLabel);

    const mapsBtn = $("event-maps-btn");
    if (mapsBtn && ev.googleMapsUrl) {
      mapsBtn.href = ev.googleMapsUrl;
    }

    // 05 — Countdown
    setText("countdown-label", cfg.countdown.sectionLabel);
    setText("countdown-headline", cfg.countdown.headline);

    // 06 — Dress Code
    const dc = cfg.dressCode;
    setText("dress-section-label", dc.sectionLabel);
    setText("dress-title", dc.title);
    setText("dress-subtitle", dc.subtitle);
    setText("dress-instructions", dc.styleInstructions);

    const swatchesEl = $("dress-swatches");
    if (swatchesEl && Array.isArray(dc.paletteSwatches)) {
      swatchesEl.innerHTML = dc.paletteSwatches
        .map(
          (s) => `
          <div class="swatch-chip">
            <span class="swatch-dot" style="background:${escapeHtml(s.hex)}"></span>
            <span class="micro-label">${escapeHtml(s.name)}</span>
          </div>`
        )
        .join("");
    }

    const lookbookEl = $("dress-lookbook");
    if (lookbookEl && Array.isArray(dc.lookbookCards)) {
      lookbookEl.innerHTML = dc.lookbookCards
        .map(
          (card) => `
          <article class="look-card">
            <img src="${escapeHtml(card.image)}" alt="${escapeHtml(card.title)}" loading="lazy" />
            <div class="look-card__body">
              <span class="micro-label">${escapeHtml(card.tag)}</span>
              <h3>${escapeHtml(card.title)}</h3>
              <p>${escapeHtml(card.caption)}</p>
            </div>
          </article>`
        )
        .join("");
    }

    // 07 — The Lineup (Itinerary)
    const it = cfg.itinerary;
    setText("lineup-section-label", it.sectionLabel);
    setText("lineup-title", it.title);
    setText("lineup-note", it.note);

    const lineupList = $("lineup-list");
    if (lineupList && Array.isArray(it.schedule)) {
      lineupList.innerHTML = it.schedule
        .map(
          (item) => `
          <li class="timeline-item">
            <div class="timeline-time">${escapeHtml(item.time)}</div>
            <div class="timeline-content">
              <h3>${escapeHtml(item.activity)}</h3>
              <p>${escapeHtml(item.detail)}</p>
            </div>
          </li>`
        )
        .join("");
    }

    // 08 — RSVP Settings
    const rsvp = cfg.rsvp;
    setText("rsvp-section-label", rsvp.sectionLabel);
    setText("rsvp-title", rsvp.title);
    setText("rsvp-subtitle", rsvp.subtitle);
    setText("rsvp-deadline", rsvp.deadlineText);

    const guestCountSelect = $("guest-count");
    if (guestCountSelect && rsvp.maxGuestsPerInvite) {
      guestCountSelect.innerHTML = "";
      for (let i = 1; i <= rsvp.maxGuestsPerInvite; i++) {
        const opt = document.createElement("option");
        opt.value = String(i);
        opt.textContent = i === 1 ? "1 Member (Just me)" : `${i} Members (Including guests)`;
        guestCountSelect.appendChild(opt);
      }
    }

    const rsvpForm = $("rsvp-form");
    const modeNotice = $("rsvp-mode-notice");
    if (rsvpForm && rsvp.submissionMode === "netlify") {
      rsvpForm.setAttribute("data-netlify", "true");
      if (modeNotice) {
        modeNotice.innerHTML = "<strong>NETLIFY FORMS ACTIVE:</strong> Submissions are configured for Netlify static form handling.";
      }
    } else if (rsvp.submissionMode === "formspree" && modeNotice) {
      modeNotice.innerHTML = "<strong>FORMSPREE CONNECTED:</strong> Submissions will be delivered directly to your configured Formspree endpoint.";
    }

    // 09 — Photo Diary (The Evidence)
    const pd = cfg.photoDiary;
    setText("diary-section-label", pd.sectionLabel);
    setText("diary-title", pd.title);
    setText("diary-subtitle", pd.subtitle);

    const evidenceGrid = $("evidence-grid");
    if (evidenceGrid && Array.isArray(pd.photos)) {
      evidenceGrid.innerHTML = pd.photos
        .map(
          (photo, idx) => `
          <figure class="evidence-card" tabindex="0" role="button" data-index="${idx}" aria-label="View full screen: ${escapeHtml(photo.caption)}">
            <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.caption)}" loading="lazy" />
            <figcaption>
              <span>${escapeHtml(photo.caption)}</span>
              <span class="micro-label">EXPAND ↗</span>
            </figcaption>
          </figure>`
        )
        .join("");
    }

    // 10 — Notes for the Bride
    setText("notes-section-label", cfg.notesWall.sectionLabel);
    setText("notes-title", cfg.notesWall.title);
    setText("notes-subtitle", cfg.notesWall.subtitle);

    // 11 — Gift Edit
    const ge = cfg.giftEdit;
    const giftSection = $("gift-edit");
    const navGiftLink = $("nav-gift-link");
    if (ge.enabled === false) {
      if (giftSection) giftSection.hidden = true;
      if (navGiftLink) navGiftLink.hidden = true;
    } else {
      setText("gift-section-label", ge.sectionLabel);
      setText("gift-title", ge.title);
      setText("gift-intro", ge.intro);
      const giftGrid = $("gift-grid");
      if (giftGrid && Array.isArray(ge.items)) {
        giftGrid.innerHTML = ge.items
          .map(
            (item) => `
            <article class="gift-card">
              <div>
                <span class="micro-label">${escapeHtml(item.category)}</span>
                <h3>${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.description)}</p>
              </div>
              <a href="${escapeHtml(item.url)}" class="btn-outline" ${item.url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>
                ${escapeHtml(item.buttonLabel)} ↗
              </a>
            </article>`
          )
          .join("");
      }
    }

    // 12 — Closing
    const cl = cfg.closing;
    setText("closing-line-1", cl.headlineLine1);
    setText("closing-line-2", cl.headlineLine2);
    setText("closing-message", cl.thankYouMessage);
    setText("closing-signature", cl.signature);
    setText("back-to-top-btn", cl.backToTopLabel);
    const closingImg = $("closing-photo");
    if (closingImg) closingImg.src = cl.photo;
  }

  /* --------------------------------------------------------------------------
     3. SECRET CLUB DOOR & OPTIONAL CRYSTAL CHIME
  -------------------------------------------------------------------------- */
  function playChampagneChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [587.33, 880, 1174.66]; // D5, A5, D6 bright harmonic chord
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);
        gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + idx * 0.08 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.08 + 1.1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.08);
        osc.stop(ctx.currentTime + idx * 0.08 + 1.15);
      });
    } catch (_) {
      // Audio gracefully ignored if blocked by browser policy
    }
  }

  function initSecretDoor() {
    const door = $("secret-door");
    const btn = $("request-access-btn");
    const soundCheckbox = $("sound-toggle-input");
    if (!door || !btn) return;

    btn.addEventListener("click", () => {
      if (soundCheckbox && soundCheckbox.checked) {
        playChampagneChime();
      }
      door.classList.add("is-opening");
      document.body.classList.remove("door-locked");
      setTimeout(() => {
        door.classList.add("is-hidden");
      }, 950);
    });
  }

  /* --------------------------------------------------------------------------
     4. LIVE COUNTDOWN TIMER
  -------------------------------------------------------------------------- */
  function initCountdown() {
    const targetMs = new Date(cfg.countdown.targetDateISO).getTime();
    const daysEl = $("cd-days");
    const hoursEl = $("cd-hours");
    const minsEl = $("cd-minutes");
    const secsEl = $("cd-seconds");
    const statusEl = $("countdown-status");

    if (Number.isNaN(targetMs)) {
      if (statusEl) {
        statusEl.hidden = false;
        statusEl.textContent = "Invalid countdown date format in js/config.js.";
      }
      return;
    }

    function updateUnit(el, val) {
      if (!el) return;
      const formatted = String(val).padStart(2, "0");
      if (el.textContent !== formatted) {
        el.textContent = formatted;
        el.classList.add("tick");
        setTimeout(() => el.classList.remove("tick"), 220);
      }
    }

    function tick() {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        updateUnit(daysEl, 0);
        updateUnit(hoursEl, 0);
        updateUnit(minsEl, 0);
        updateUnit(secsEl, 0);
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.textContent = cfg.countdown.completedMessage;
        }
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      updateUnit(daysEl, days);
      updateUnit(hoursEl, hours);
      updateUnit(minsEl, mins);
      updateUnit(secsEl, secs);
    }

    tick();
    setInterval(tick, 1000);
  }

  /* --------------------------------------------------------------------------
     5. RSVP FORM HANDLING (HONEST DEMO + FORMSPREE + NETLIFY SUPPORT)
  -------------------------------------------------------------------------- */
  function initRsvp() {
    const form = $("rsvp-form");
    const confirmation = $("rsvp-confirmation");
    const errorEl = $("rsvp-error");
    const resetBtn = $("rsvp-reset-btn");
    if (!form || !confirmation) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      errorEl.hidden = true;

      const name = $("guest-name").value.trim();
      const attendance = $("attendance").value;
      const guestCount = $("guest-count").value;
      const dietary = $("dietary").value.trim() || "None specified";
      const message = $("guest-message").value.trim();

      if (!name) {
        errorEl.textContent = "Please enter your full name so we can check the VIP list.";
        errorEl.hidden = false;
        $("guest-name").focus();
        return;
      }

      const mode = cfg.rsvp.submissionMode;

      try {
        if (mode === "formspree") {
          const res = await fetch(cfg.rsvp.formspreeEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name, attendance, guestCount, dietary, message })
          });
          if (!res.ok) throw new Error("Formspree endpoint rejected the request.");
        } else if (mode === "netlify") {
          const formData = new URLSearchParams(new FormData(form)).toString();
          const res = await fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: formData
          });
          if (!res.ok) throw new Error("Netlify Forms submission failed.");
        }

        // Render VIP Confirmation Screen
        form.hidden = true;
        confirmation.hidden = false;

        setText(
          "confirm-heading",
          attendance.includes("Accepts") ? `WELCOME TO THE CLUB, ${name.toUpperCase()}!` : `WE'LL MISS YOU, ${name.toUpperCase()}!`
        );
        setText("confirm-summary", `${cfg.hero.brideDisplayName}'s Bridal Shower • ${cfg.eventDetails.date}`);

        $("confirm-ticket").innerHTML = `
          <strong>MEMBER:</strong> ${escapeHtml(name)}<br/>
          <strong>STATUS:</strong> ${escapeHtml(attendance)}<br/>
          <strong>PARTY SIZE:</strong> ${escapeHtml(guestCount)}<br/>
          <strong>DIETARY:</strong> ${escapeHtml(dietary)}
          ${message ? `<br/><strong>NOTE:</strong> “${escapeHtml(message)}”` : ""}
        `;

        setText(
          "confirm-disclaimer",
          mode === "demo"
            ? "Preview Mode: This confirmation pass was generated locally in your browser. To store guest RSVPs online, activate 'formspree' or 'netlify' in js/config.js."
            : "Your RSVP has been transmitted to the host's configured form service."
        );
      } catch (err) {
        errorEl.textContent = `Could not submit RSVP: ${err.message}. Please contact ${cfg.rsvp.hostContactEmail}.`;
        errorEl.hidden = false;
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        confirmation.hidden = true;
        form.hidden = false;
      });
    }
  }

  /* --------------------------------------------------------------------------
     6. FULL-SCREEN LIGHTBOX FOR PHOTO DIARY
  -------------------------------------------------------------------------- */
  function initLightbox() {
    const lightbox = $("lightbox");
    const imgEl = $("lightbox-img");
    const capEl = $("lightbox-caption");
    const closeBtn = $("lightbox-close");
    const prevBtn = $("lightbox-prev");
    const nextBtn = $("lightbox-next");
    const photos = cfg.photoDiary.photos || [];
    let currentIndex = 0;

    if (!lightbox || !photos.length) return;

    function openAt(idx) {
      currentIndex = (idx + photos.length) % photos.length;
      imgEl.src = photos[currentIndex].src;
      imgEl.alt = photos[currentIndex].caption;
      capEl.textContent = photos[currentIndex].caption;
      lightbox.hidden = false;
    }

    function close() {
      lightbox.hidden = true;
    }

    document.querySelectorAll(".evidence-card").forEach((card) => {
      const idx = Number(card.getAttribute("data-index"));
      card.addEventListener("click", () => openAt(idx));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openAt(idx);
        }
      });
    });

    closeBtn.addEventListener("click", close);
    prevBtn.addEventListener("click", () => openAt(currentIndex - 1));
    nextBtn.addEventListener("click", () => openAt(currentIndex + 1));

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) close();
    });

    document.addEventListener("keydown", (e) => {
      if (lightbox.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") openAt(currentIndex - 1);
      if (e.key === "ArrowRight") openAt(currentIndex + 1);
    });
  }

  /* --------------------------------------------------------------------------
     7. INTERACTIVE NOTES WALL (LOCAL PREVIEW + SEEDED NOTES)
  -------------------------------------------------------------------------- */
  function initNotesWall() {
    const wall = $("notes-wall-grid");
    const form = $("note-form");
    const errorEl = $("note-error");
    const STORAGE_KEY = "bsc_bride_notes_v1";

    if (!wall || !form) return;

    let savedNotes = [];
    try {
      savedNotes = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch (_) {
      savedNotes = [];
    }

    function renderNotes() {
      const allNotes = [...savedNotes, ...(cfg.notesWall.initialNotes || [])];
      wall.innerHTML = allNotes
        .map(
          (n) => `
          <article class="note-card">
            <p class="note-quote">“${escapeHtml(n.message)}”</p>
            <div class="note-meta">
              <strong>${escapeHtml(n.author)}</strong>
              <span>${escapeHtml(n.role || "Club Member")}</span>
            </div>
          </article>`
        )
        .join("");
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      errorEl.hidden = true;

      const author = $("note-author").value.trim();
      const role = $("note-role").value.trim() || "Club Member";
      const message = $("note-text").value.trim();

      if (!author || !message) {
        errorEl.textContent = "Please add both your name and a short note for the bride.";
        errorEl.hidden = false;
        return;
      }

      savedNotes.unshift({ author: author.toUpperCase(), role, message });
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(savedNotes));
      } catch (_) {}

      form.reset();
      renderNotes();
    });

    renderNotes();
  }

  /* --------------------------------------------------------------------------
     8. MOBILE NAVIGATION, SCROLL REVEALS & BACK TO TOP
  -------------------------------------------------------------------------- */
  function initNavigationAndScroll() {
    const toggle = $("nav-toggle");
    const nav = $("primary-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    const topBtn = $("back-to-top-btn");
    if (topBtn) {
      topBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Initialize Everything
  applyTheme();
  populateContent();
  initSecretDoor();
  initCountdown();
  initRsvp();
  initLightbox();
  initNotesWall();
  initNavigationAndScroll();
})();