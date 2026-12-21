/* ==========================================================================
   PANPOX ESKUAK — MAISON DE MANICURA · BASAURI (manicurabasauri.com)
   Interactions:
   - Fine gold scroll-progress hairline
   - Interactive 5-Step Ritual accordion + smooth photographic cross-fade
   - Couture Spa Ledger (all 39 real Booksy services with dotted leaders)
   - Live Open/Closed indicator (Europe/Madrid · L-V 10:00-19:00 continuo)
   - Lookbook filters + Universal Lightbox (Client Proof & Lookbook)
   - Concierge Booking Engine (Booksy + pre-formatted WhatsApp)
   ========================================================================== */

(() => {
  const WHATSAPP_NUMBER = "34643417032";
  const BOOKSY_URL =
    "https://booksy.com/es-es/178666_panpox-eskuak_salon-de-unas_73614_elexalde#ba_s=sgr_1";

  // ------------------------------------------------------------------------
  // 1. COMPLETE REAL 39-SERVICE BOOKSY CATALOG
  // ------------------------------------------------------------------------
  const CATALOG = {
    populares: [
      {
        name: "Manicura completa semipermanente",
        desc: "Corte, limado, retirada minuciosa de cutículas y esmaltado semipermanente en un tono.",
        price: "24,00 €",
        dur: "1h",
        star: true,
      },
      {
        name: "Manicura completa + Builder",
        desc: "Refuerzo estructural con gel builder sobre uña natural para máxima resistencia y brillo.",
        price: "33,00 €",
        dur: "1h 30m",
        star: true,
      },
      {
        name: "Soft Gel",
        desc: "Extensión ligera, flexible y con arquitectura súper natural.",
        price: "40,00 €",
        dur: "1h 30m",
        star: true,
      },
      {
        name: "Pedicura completa semipermanente",
        desc: "Ritual spa integral de pies con cutículas, durezas, hidratación y color duradero.",
        price: "36,00 €",
        dur: "1h",
        star: true,
      },
      {
        name: "Laminado de cejas",
        desc: "Alineado, peinado y fijación profesional para enmarcar tu mirada.",
        price: "26,00 €",
        dur: "1h",
      },
      {
        name: "Depilación en cera + henna",
        desc: "Diseño con cera y sombreado natural de henna adaptado a tu tono.",
        price: "20,00 €",
        dur: "30m",
      },
    ],
    manicura: [
      {
        name: "Manicura completa semipermanente",
        desc: "Corte, limado, cutículas y esmaltado semipermanente un solo tono.",
        price: "24,00 €",
        dur: "1h",
        star: true,
      },
      {
        name: "Manicura completa + Builder",
        desc: "Gel builder de refuerzo sobre la uña natural para un acabado más resistente.",
        price: "33,00 €",
        dur: "1h 30m",
        star: true,
      },
      {
        name: "Soft Gel",
        desc: "Extensión ligera y flexible con resultado impecable.",
        price: "40,00 €",
        dur: "1h 30m",
        star: true,
      },
      {
        name: "Refuerzo Acrigel, Gel o Acrílico",
        desc: "Ideal para uñas débiles o quebradizas que buscan estructura.",
        price: "39,00 €",
        dur: "2h",
      },
      {
        name: "Uñas esculpidas · Largo #1 y #2",
        desc: "Extensión personalizada en longitudes cortas a medias.",
        price: "50,00 €",
        dur: "2h",
      },
      {
        name: "Uñas esculpidas · Largo #3 y #4",
        desc: "Arquitectura de precisión en mayor longitud.",
        price: "55,00 €",
        dur: "2h 30m",
      },
      {
        name: "Relleno #1 y #2",
        desc: "Mantenimiento y equilibrado de crecimiento para longitudes cortas a medias.",
        price: "43,00 €",
        dur: "2h",
      },
      {
        name: "Relleno #3 y #4",
        desc: "Mantenimiento para uñas esculpidas largas.",
        price: "46,00 €",
        dur: "2h",
      },
      {
        name: "Manicura completa esmaltado tradicional",
        desc: "Trabajo completo de cutículas, limado y color clásico.",
        price: "19,00 €",
        dur: "35m",
      },
      {
        name: "Manicura semi express",
        desc: "Retirada de esmalte, limado y color semipermanente (sin cutícula).",
        price: "19,00 €",
        dur: "45m",
      },
      {
        name: "Manicura express tradicional",
        desc: "Limado y esmaltado tradicional rápido (sin retirada de cutícula).",
        price: "15,00 €",
        dur: "30m",
      },
      {
        name: "Manicura completa sin esmaltado",
        desc: "Corte, limado y limpieza profunda de cutículas con acabado natural.",
        price: "13,00 €",
        dur: "30m",
      },
      {
        name: "Cortar y limar uñas manos",
        desc: "Mantenimiento limpio y natural para dar forma.",
        price: "7,00 €",
        dur: "15m",
      },
      {
        name: "Retirar semipermanente + dar forma",
        desc: "Eliminación cuidadosa y limado armonioso.",
        price: "12,00 €",
        dur: "20m",
      },
      {
        name: "Retirar acrílico, gel o polygel",
        desc: "Retirada segura respetando la lámina natural.",
        price: "10,00 €",
        dur: "15m",
      },
      {
        name: "Retirar esmaltado semipermanente",
        desc: "Eliminación limpia sin dañar tu uña natural.",
        price: "8,00 €",
        dur: "15m",
      },
      {
        name: "Reconstrucción desde cero (1 uña)",
        desc: "Creación completa de una uña rota o ausente.",
        price: "4,00 €",
        dur: "15m",
      },
      {
        name: "Reparación de 1 uña natural",
        desc: "Reparación puntual con gel resistente.",
        price: "2,00 €",
        dur: "10m",
      },
    ],
    pedicura: [
      {
        name: "Pedicura completa semipermanente",
        desc: "Ritual completo con baño, cutículas, durezas, hidratación y esmaltado brillante.",
        price: "36,00 €",
        dur: "1h",
        star: true,
      },
      {
        name: "Pedicura completa esmalte tradicional",
        desc: "Cuidado integral de pies y esmaltado clásico.",
        price: "30,00 €",
        dur: "1h",
      },
      {
        name: "Pedicura completa sin esmaltado",
        desc: "Cuidado de uñas, cutículas, durezas e hidratación relajante.",
        price: "24,00 €",
        dur: "45m",
      },
      {
        name: "Pedicura express semipermanente",
        desc: "Limado y color semipermanente duradero en menos tiempo.",
        price: "23,00 €",
        dur: "45m",
      },
      {
        name: "Pedicura express esmalte tradicional",
        desc: "Servicio ágil con limado y esmaltado clásico.",
        price: "18,00 €",
        dur: "45m",
      },
      {
        name: "Retirar semi de pies + cortar y limar",
        desc: "Eliminación segura de semipermanente con corte y forma.",
        price: "13,00 €",
        dur: "15m",
      },
      {
        name: "Cortar y limar uñas de pies",
        desc: "Mantenimiento limpio y preciso.",
        price: "10,00 €",
        dur: "15m",
      },
      {
        name: "Retirar semipermanente uñas de pies",
        desc: "Eliminación cuidadosa sin debilitar la uña.",
        price: "8,00 €",
        dur: "15m",
      },
      {
        name: "Reconstrucción uña del pie",
        desc: "Recuperación estética y funcional de una uña dañada.",
        price: "5,00 €",
        dur: "15m",
      },
    ],
    cejas: [
      {
        name: "Laminado de cejas + henna y depilación",
        desc: "Tratamiento completo de arquitectura, laminado, cera y sombreado henna.",
        price: "45,00 €",
        dur: "1h 45m",
        star: true,
      },
      {
        name: "Laminado de cejas",
        desc: "Peinado, alineación y fijación elegante de la ceja.",
        price: "26,00 €",
        dur: "1h",
      },
      {
        name: "Depilación en cera + henna",
        desc: "Diseño con cera y sombreado de henna.",
        price: "20,00 €",
        dur: "30m",
      },
      {
        name: "Depilación cejas con cera (con medidas)",
        desc: "Visagismo personalizado y diseño con medidas.",
        price: "18,00 €",
        dur: "30m",
      },
      {
        name: "Henna cejas (sin depilar)",
        desc: "Sombreado natural para densidad y definición.",
        price: "15,00 €",
        dur: "30m",
      },
      {
        name: "Depilación cejas con cera (sin medidas)",
        desc: "Limpieza rápida manteniendo tu línea natural.",
        price: "10,00 €",
        dur: "20m",
      },
      {
        name: "Depilación labio superior",
        desc: "Depilación facial delicada.",
        price: "5,00 €",
        dur: "10m",
      },
      {
        name: "Depilación frente",
        desc: "Acabado suave y uniforme.",
        price: "5,00 €",
        dur: "10m",
      },
      {
        name: "Depilación mentón",
        desc: "Depilación facial localizada.",
        price: "5,00 €",
        dur: "10m",
      },
    ],
    ninos: [
      {
        name: "Cortar, limar y pintar uñas niñ@s",
        desc: "Servicio infantil cómodo, seguro y con esmaltado divertido.",
        price: "8,00 €",
        dur: "15m",
      },
      {
        name: "Cortar y limar uñas manos niñ@s",
        desc: "Mantenimiento básico infantil de manos.",
        price: "5,00 €",
        dur: "10m",
      },
      {
        name: "Cortar y limar uñas pies niñ@s",
        desc: "Mantenimiento básico infantil de pies.",
        price: "5,00 €",
        dur: "10m",
      },
    ],
  };

  // ------------------------------------------------------------------------
  // 2. FULL-BLEED CINEMATIC ZOOMSLIDER HERO (SLOW REGAL PACE + UNIQUE COPY PER SLIDE)
  // ------------------------------------------------------------------------
  const HERO_SLIDES_COPY = [
    {
      script: "moda en uñas",
      titleHtml: "ARTE EN MANICURA",
      long: false,
      tagline: "Colores creativos. Siempre a la moda. La mejor calidad.",
      ctaLabel: "Ver más",
      ctaHref: "#carta",
    },
    {
      script: "cuidado y precisión",
      titleHtml: "TUS MANOS EN<br>MANOS PROFESIONALES",
      long: true,
      tagline: "Técnicas que protegen tu uña natural. Acabados impecables que duran semanas.",
      ctaLabel: "Conocer el salón",
      ctaHref: "#ritual",
    },
    {
      script: "diseño a medida",
      titleHtml: "NAIL ART DE AUTOR",
      long: false,
      tagline: "Cada detalle pintado a mano. Diseños únicos hechos para destacar.",
      ctaLabel: "Ver galería",
      ctaHref: "#lookbook",
    },
    {
      script: "belleza que se siente",
      titleHtml: "EXPERIENCIA QUE<br>SE RECUERDA",
      long: true,
      tagline: "Manicura, pedicura spa y diseño de mirada en el corazón de Basauri.",
      ctaLabel: "Reservar cita",
      ctaHref: "#reservar",
    },
  ];

  const heroSlides = document.querySelectorAll(".hero-slide");
  const heroBullets = document.querySelectorAll(".hero-bullet");
  const heroCenter = document.getElementById("heroCenter");
  const heroScript = document.getElementById("heroScript");
  const heroDisplay = document.getElementById("heroDisplay");
  const heroTagline = document.getElementById("heroTagline");
  const heroCta = document.getElementById("heroCta");
  const SLIDE_INTERVAL_MS = 7200;
  let currentSlide = 0;
  let slideTimer = null;
  let textSwapTimer = null;

  function applySlideCopy(idx) {
    const data = HERO_SLIDES_COPY[idx];
    if (!data) return;
    if (heroScript) heroScript.textContent = data.script;
    if (heroDisplay) {
      heroDisplay.innerHTML = data.titleHtml;
      heroDisplay.classList.toggle("is-long", Boolean(data.long));
    }
    if (heroTagline) heroTagline.textContent = data.tagline;
    if (heroCta) {
      heroCta.href = data.ctaHref;
      const labelSpan = heroCta.querySelector("span:first-child");
      if (labelSpan) labelSpan.textContent = data.ctaLabel;
    }
  }

  function triggerHeroTextEntrance() {
    if (!heroCenter) return;
    heroCenter.classList.remove("is-exiting", "is-visible");
    // Force reflow so staggered CSS keyframe entrance replays cleanly every slide
    void heroCenter.offsetWidth;
    heroCenter.classList.add("is-visible");
  }

  function resetSlideZoom(slideEl) {
    const img = slideEl?.querySelector("img");
    if (!img) return;
    img.style.transition = "none";
    img.style.transform = "scale(1.07)";
    void img.offsetWidth;
    img.style.transition = "";
    img.style.transform = "";
  }

  function goToSlide(index) {
    if (!heroSlides.length) return;
    const next = (index + heroSlides.length) % heroSlides.length;
    if (next === currentSlide) return;

    clearTimeout(textSwapTimer);

    // 1. Gently fade out the current centered copy as the transition begins
    if (heroCenter) {
      heroCenter.classList.remove("is-visible");
      heroCenter.classList.add("is-exiting");
    }

    // 2. Reset zoom on incoming slide so Ken Burns always starts fresh
    resetSlideZoom(heroSlides[next]);

    // 3. Crossfade slides & update right-edge champagne pagination ring
    heroSlides.forEach((s, i) => s.classList.toggle("is-active", i === next));
    heroBullets.forEach((b, i) => {
      b.classList.toggle("is-active", i === next);
      b.setAttribute("aria-selected", String(i === next));
    });

    currentSlide = next;

    // 4. Swap to the new slide's tailored Spanish copy & replay staggered reveal
    textSwapTimer = setTimeout(() => {
      applySlideCopy(next);
      triggerHeroTextEntrance();
    }, 500);
  }

  function startSlider() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => goToSlide(currentSlide + 1), SLIDE_INTERVAL_MS);
  }

  heroBullets.forEach((btn) => {
    btn.addEventListener("click", () => {
      goToSlide(Number(btn.dataset.goto));
      startSlider();
    });
  });

  // Initial cinematic reveal on page load
  applySlideCopy(0);
  if (heroCenter) {
    requestAnimationFrame(() => triggerHeroTextEntrance());
  }
  if (heroSlides.length > 1) startSlider();

  // 4-Column Pillar Strip -> switches ledger tab & scrolls smoothly
  document.querySelectorAll("[data-jump-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.jumpCat;
      const matchingTab = document.querySelector(`.ledger-tab[data-cat="${cat}"]`);
      if (matchingTab) matchingTab.click();
      document.getElementById("carta")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // ------------------------------------------------------------------------
  // 2B. SCROLL PROGRESS HAIRLINE + STICKY HEADER
  // ------------------------------------------------------------------------
  const progressBar = document.getElementById("scrollProgress");
  const header = document.getElementById("siteHeader");

  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      header?.classList.toggle("is-scrolled", y > 24);
      if (progressBar) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, (y / docH) * 100) : 0;
        progressBar.style.width = `${pct}%`;
      }
    },
    { passive: true }
  );

  // Mobile Drawer
  const menuBtn = document.getElementById("menuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    mobileDrawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileDrawer.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  // ------------------------------------------------------------------------
  // 3. INTERACTIVE 5-STEP RITUAL ACCORDION + PHOTO CROSS-FADE
  // ------------------------------------------------------------------------
  const ritualCaptions = [
    "I · Espacio Panpox Eskuak · Arizgoiti",
    "II · Pedicura Spa & Exfoliación",
    "III · Arquitectura de Cutículas & Uña Natural",
    "IV · Hidratación & Brillo Espejo",
    "V · Acabados Semipermanente, Builder & Cat-Eye",
  ];
  const ritualSteps = document.querySelectorAll(".ritual-step");
  const ritualImgs = document.querySelectorAll("[data-step-img]");
  const ritualCaptionTitle = document.getElementById("ritualCaptionTitle");

  function activateRitual(idx) {
    ritualSteps.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    ritualImgs.forEach((img) => {
      img.classList.toggle("is-shown", Number(img.dataset.stepImg) === idx);
    });
    if (ritualCaptionTitle) {
      ritualCaptionTitle.textContent = ritualCaptions[idx] || ritualCaptions[0];
    }
  }

  ritualSteps.forEach((btn) => {
    const idx = Number(btn.dataset.step);
    btn.addEventListener("click", () => activateRitual(idx));
    btn.addEventListener("mouseenter", () => {
      if (window.innerWidth > 1024) activateRitual(idx);
    });
  });

  // ------------------------------------------------------------------------
  // 4. COUTURE SPA LEDGER RENDERER
  // ------------------------------------------------------------------------
  const ledgerColumns = document.getElementById("ledgerColumns");
  const ledgerTabs = document.querySelectorAll(".ledger-tab");

  function renderLedger(key) {
    if (!ledgerColumns) return;
    const list = CATALOG[key] || [];
    ledgerColumns.innerHTML = list
      .map(
        (item) => `
      <article class="ledger-row">
        <div class="ledger-top">
          <h3 class="ledger-name">${item.name}${item.star ? '<span class="ledger-star" title="Más elegido">✦</span>' : ""}</h3>
          <span class="ledger-dots" aria-hidden="true"></span>
          <span class="ledger-price">${item.price}</span>
        </div>
        <div class="ledger-bottom">
          <p class="ledger-desc">${item.desc}</p>
          <div class="ledger-meta">
            <span class="ledger-dur">${item.dur}</span>
            <button type="button" class="ledger-pick" data-pick="${item.name}" data-price="${item.price}">Elegir</button>
          </div>
        </div>
      </article>`
      )
      .join("");

    ledgerColumns.querySelectorAll(".ledger-pick").forEach((btn) => {
      btn.addEventListener("click", () => {
        booking.service = btn.dataset.pick;
        booking.price = btn.dataset.price;
        syncServiceSelection();
        syncWhatsApp();
        document.getElementById("reservar")?.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  ledgerTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      ledgerTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      renderLedger(tab.dataset.cat);
    });
  });

  // ------------------------------------------------------------------------
  // 5. LOOKBOOK FILTERS & UNIVERSAL LIGHTBOX
  // ------------------------------------------------------------------------
  const lbFilters = document.querySelectorAll(".lb-filter");
  const lbItems = document.querySelectorAll(".lb-item");

  lbFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      lbFilters.forEach((b) => b.classList.toggle("is-active", b === btn));
      lbItems.forEach((item) => {
        item.classList.toggle("is-hidden", f !== "all" && item.dataset.category !== f);
      });
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCap = document.getElementById("lightboxCap");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(src, caption) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || "Panpox Eskuak";
    if (lightboxCap) lightboxCap.textContent = caption || "";
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox?.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    const go = () => {
      const img = el.querySelector("img");
      if (img) openLightbox(img.src, el.dataset.lightbox);
    };
    el.addEventListener("click", go);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        go();
      }
    });
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // ------------------------------------------------------------------------
  // 6. CONCIERGE BOOKING ENGINE (BOOKSY + WHATSAPP)
  // ------------------------------------------------------------------------
  const booking = {
    service: "Manicura completa semipermanente",
    price: "24,00 €",
    staff: "Cualquier especialista",
    when: "Esta semana · Mañana (10:00 – 14:00)",
    name: "",
  };

  const serviceOpts = document.querySelectorAll('[data-group="service"]');
  const staffOpts = document.querySelectorAll('[data-group="staff"]');
  const whenOpts = document.querySelectorAll('[data-group="when"]');
  const nameInput = document.getElementById("clientName");
  const waPreview = document.getElementById("waPreview");
  const waSubmitBtn = document.getElementById("waSubmitBtn");
  const booksySubmitBtn = document.getElementById("booksySubmitBtn");

  function syncServiceSelection() {
    let matched = false;
    serviceOpts.forEach((opt) => {
      const ok = opt.dataset.value === booking.service;
      opt.classList.toggle("is-selected", ok);
      opt.setAttribute("aria-pressed", String(ok));
      if (ok) matched = true;
    });
    const note = document.getElementById("selectedServiceNote");
    if (note) {
      note.textContent = matched
        ? ""
        : `Seleccionado de la carta: ${booking.service} (${booking.price})`;
    }
  }

  function syncWhatsApp() {
    const hi = booking.name.trim()
      ? `¡Hola chicas! Soy ${booking.name.trim()}.`
      : "¡Hola, Panpox Eskuak!";
    const staffLine =
      booking.staff === "Cualquier especialista"
        ? ""
        : `\n• Especialista: ${booking.staff}`;
    const msg = `${hi} Quería pedir cita en Panpox Eskuak (Basauri):\n• Servicio: ${booking.service} (${booking.price})${staffLine}\n• Preferencia: ${booking.when}\n¿Tenéis hueco disponible? ¡Gracias!`;

    if (waPreview) waPreview.textContent = msg;
    if (waSubmitBtn) {
      waSubmitBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    }
    if (booksySubmitBtn) booksySubmitBtn.href = BOOKSY_URL;
  }

  function bindOpts(nodes, cb) {
    nodes.forEach((node) => {
      node.addEventListener("click", () => {
        nodes.forEach((n) => {
          n.classList.remove("is-selected");
          n.setAttribute("aria-pressed", "false");
        });
        node.classList.add("is-selected");
        node.setAttribute("aria-pressed", "true");
        cb(node);
        syncWhatsApp();
      });
    });
  }

  bindOpts(serviceOpts, (n) => {
    booking.service = n.dataset.value;
    booking.price = n.dataset.price || "";
    const note = document.getElementById("selectedServiceNote");
    if (note) note.textContent = "";
  });
  bindOpts(staffOpts, (n) => (booking.staff = n.dataset.value));
  bindOpts(whenOpts, (n) => (booking.when = n.dataset.value));

  nameInput?.addEventListener("input", (e) => {
    booking.name = e.target.value;
    syncWhatsApp();
  });

  // ------------------------------------------------------------------------
  // 7. LIVE OPEN/CLOSED INDICATOR (BASAURI · L-V 10:00-19:00 CONTINUO)
  // ------------------------------------------------------------------------
  function updateLiveStatus() {
    const el = document.getElementById("liveStatus");
    const txt = document.getElementById("liveStatusText");

    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Madrid",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(now);

    const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    const d = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 0 }[map.weekday] ?? now.getDay();
    const mins = parseInt(map.hour, 10) * 60 + parseInt(map.minute, 10);

    document.querySelectorAll(".hours-ledger li").forEach((li) => {
      const days = (li.dataset.days || "").split(",").map(Number);
      li.classList.toggle("is-today", days.includes(d));
    });

    let open = false;
    let label = "Abre L–V 10:00";

    if (d >= 1 && d <= 5) {
      if (mins >= 600 && mins < 1140) {
        open = true;
        label = "Abierto ahora · Hasta las 19:00";
      } else if (mins < 600) {
        label = "Abre hoy a las 10:00";
      } else {
        label = d === 5 ? "Cerrado · Mañana Sáb 10:00" : "Cerrado · Mañana 10:00";
      }
    } else if (d === 6) {
      if (mins >= 600 && mins < 840) {
        open = true;
        label = "Abierto hoy · Hasta las 14:00";
      } else if (mins < 600) {
        label = "Abre hoy Sábado 10:00";
      } else {
        label = "Cerrado · Abre Lunes 10:00";
      }
    } else {
      label = "Domingo cerrado · L–V 10:00–19:00";
    }

    el?.classList.toggle("is-closed", !open);
    if (txt) txt.textContent = label;
  }

  // ------------------------------------------------------------------------
  // 8. EDITORIAL REVEAL
  // ------------------------------------------------------------------------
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
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((r) => io.observe(r));
  } else {
    reveals.forEach((r) => r.classList.add("is-visible"));
  }

  // Init
  renderLedger("populares");
  updateLiveStatus();
  setInterval(updateLiveStatus, 60000);
  syncWhatsApp();
})();
