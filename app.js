// Interactive controller for 義大利 10 日行程攻略 (2027)
// Refined following unslop by Damir Sokolovsky (@heydamir), CC BY 4.0
(function () {
  "use strict";

  const DATA = window.ITALY_GUIDE_DATA;
  if (!DATA) return;

  // One Lucide icon set, strictly 16x16px, stroke-width 1.5
  const ICONS = {
    plane: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
    bus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6v6M15 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/></svg>',
    train: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="3" rx="2"/><path d="M4 11h16M12 3v8M8 19l-2 3M18 22l-2-3M8 15h.01M16 15h.01"/></svg>',
    rail: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15h16a2 2 0 0 0-2-5l-4-4H6a2 2 0 0 0-2 2v7Z"/><path d="M3 19h18M8 15v4M15 15v4"/></svg>',
    ship: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1 .6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M19.38 20A11.6 11.6 0 0 0 21 14l-9-4-9 4c0 2.9.94 5.34 2.81 7.76"/><path d="M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6"/></svg>',
    footprints: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/></svg>',
    home: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
    chevronRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    arrowUpRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
    bookmark: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>',
    bookmarkFilled: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>',
    check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>'
  };

  function readStore(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeStore(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  let checkedIds = new Set(readStore("italy2027_checklist", []));
  let savedIds = new Set(readStore("italy2027_souvenirs", []));
  let activeCat = "all";
  let activeCity = "civita";

  function scrollToId(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const isMobile = window.innerWidth < 860;
    const offset = isMobile ? 116 : 80;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  }

  // Theme Control (with WebKit custom-property transition flush)
  function setTheme(mode, save) {
    const root = document.documentElement;
    root.classList.add("switching-theme");
    root.setAttribute("data-theme", mode);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", mode === "dark" ? "#161513" : "#F7F4EE");
    }
    document.querySelectorAll(".theme-seg-btn").forEach((btn) => {
      const on = btn.dataset.setTheme === mode;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    void root.offsetHeight;
    window.requestAnimationFrame(() => {
      root.classList.remove("switching-theme");
    });
    if (save) {
      try {
        localStorage.setItem("italy2027_theme", mode);
      } catch (_) {}
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem("italy2027_theme");
    } catch (_) {}
    setTheme(saved === "dark" ? "dark" : "light", false);
    document.querySelectorAll(".theme-seg-btn").forEach((btn) => {
      btn.addEventListener("click", () => setTheme(btn.dataset.setTheme, true));
    });
  }

  // Lightbox
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-caption");

  function openLightbox(src, caption) {
    lbImg.src = src;
    lbImg.alt = caption || "";
    lbCap.textContent = caption || "";
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    lbImg.src = "";
  }

  function initLightbox() {
    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lb.classList.contains("is-open")) closeLightbox();
    });
    document.getElementById("hero-visual-zoom").addEventListener("click", () => {
      openLightbox(DATA.meta.heroImage, DATA.meta.heroCaption);
    });
  }

  // Overview: Moment #2 Precision Natural Earth Cartographic Map + 10-Day Timeline
  function renderOverview() {
    const mapRoot = document.getElementById("map-root");
    const timelineRoot = document.getElementById("timeline-root");
    const GEO = window.ITALY_MAP_GEO || { viewBox: "0 0 400 428", italyPath: "", neighborPath: "" };
    const stopMap = {};
    DATA.mapStops.forEach((s) => {
      stopMap[s.key] = s;
    });

    const nodesSvg = DATA.mapStops.map((s) => {
      const tx = s.x + (s.dx || 0);
      const ty = s.y + (s.dy || 0);
      const anchor = s.anchor || "start";
      return `
        <g class="map-stop ${s.key === activeCity ? "is-active" : ""}" data-city="${s.key}" tabindex="0" role="button" aria-label="${s.name} ${s.dates}">
          <circle cx="${s.x}" cy="${s.y}" r="16" fill="transparent"></circle>
          <circle class="map-dot" cx="${s.x}" cy="${s.y}" r="5"></circle>
          <text class="map-name" x="${tx}" y="${ty}" text-anchor="${anchor}">${s.name}</text>
          <text class="map-date mono" x="${tx}" y="${ty + 13}" text-anchor="${anchor}">${s.dates}</text>
        </g>
      `;
    }).join("");

    mapRoot.innerHTML = `
      <svg class="map-svg" viewBox="${GEO.viewBox}" aria-label="義大利十日路線圖">
        <!-- Surrounding European Landmasses (Natural Earth 1:10m) -->
        <path d="${GEO.neighborPath}" fill="var(--map-neighbor)" stroke="var(--map-border-neighbor)" stroke-width="0.8" stroke-linejoin="round"/>

        <!-- Italy, Sicily/Sardinia & Enclaves (Natural Earth 1:10m) -->
        <path d="${GEO.italyPath}" fill="var(--map-land)" stroke="var(--map-stroke)" stroke-width="1.15" stroke-linejoin="round"/>

        <!-- Subtle Sea Labels -->
        <text class="map-sea-label" x="96" y="324" text-anchor="middle">第勒尼安海</text>
        <text class="map-sea-label" x="312" y="182" text-anchor="middle">亞得里亞海</text>

        <!-- Tour Bus Routes (Solid Counter-Clockwise Coastal Northbound & Inland Southbound) -->
        <path d="M222.6,284.8 Q209,264 205.2,240.3" fill="none" stroke="var(--accent)" stroke-width="2.1" stroke-linecap="round"/>
        <path d="M205.2,240.3 Q153,220 127.4,172.1" fill="none" stroke="var(--accent)" stroke-width="2.1" stroke-linecap="round"/>
        <path d="M127.4,172.1 Q109,162 96.8,147.9" fill="none" stroke="var(--accent)" stroke-width="2.1" stroke-linecap="round"/>
        <path d="M96.8,147.9 Q76,108 72.3,61.1" fill="none" stroke="var(--accent)" stroke-width="2.1" stroke-linecap="round"/>
        <path d="M166.2,169.2 L169.6,197.4" fill="none" stroke="var(--accent)" stroke-width="2.1" stroke-linecap="round"/>
        <path d="M169.6,197.4 Q228,224 222.6,284.8" fill="none" stroke="var(--accent)" stroke-width="2.1" stroke-linecap="round"/>

        <!-- High-Speed Rail Routes (Dashed: Milan -> Venice -> Florence) -->
        <path d="M72.3,61.1 Q143,45 214.3,62.6" fill="none" stroke="var(--accent)" stroke-width="2.1" stroke-dasharray="5 4" stroke-linecap="round"/>
        <path d="M214.3,62.6 Q191,114 166.2,169.2" fill="none" stroke="var(--accent)" stroke-width="2.1" stroke-dasharray="5 4" stroke-linecap="round"/>

        <!-- Directional Chevrons along Loop -->
        <path d="M158,208 L153,203 L159,201" fill="none" stroke="var(--accent)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M140,50 L146,53 L140,56" fill="none" stroke="var(--accent)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M213,229 L213,236 L207,232" fill="none" stroke="var(--accent)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>

        ${nodesSvg}
      </svg>

      <div class="map-footer">
        <div class="map-meta-row">
          <div class="route-key">
            <span><i class="sig-line"></i>遊覽車</span>
            <span><i class="sig-line dashed"></i>高速鐵路</span>
          </div>
          <button type="button" class="quiet-link" id="orig-map-btn">檢視 PDF 原圖</button>
        </div>

        <div class="map-detail" id="map-detail-box"></div>
      </div>
    `;

    timelineRoot.innerHTML = DATA.overviewTimeline.map((row) => `
      <button type="button" class="timeline-row" data-day="${row.dayId}" data-city="${row.cityKey}">
        <span class="timeline-icon">${ICONS[row.icon] || ICONS.footprints}</span>
        <span class="timeline-date mono">${row.date} ${row.dow}</span>
        <span class="timeline-summary">${row.summary}</span>
        <span class="timeline-chevron">${ICONS.chevronRight}</span>
      </button>
    `).join("");

    function selectCity(key) {
      const norm = key === "vatican" ? "rome" : key;
      const stop = stopMap[norm] || DATA.mapStops[0];
      activeCity = stop.key;

      mapRoot.querySelectorAll(".map-stop").forEach((g) => {
        g.classList.toggle("is-active", g.dataset.city === stop.key);
      });
      timelineRoot.querySelectorAll(".timeline-row").forEach((r) => {
        const rk = r.dataset.city === "vatican" ? "rome" : r.dataset.city;
        r.classList.toggle("is-active", rk === stop.key);
      });

      const box = document.getElementById("map-detail-box");
      box.innerHTML = `
        <div>
          <div class="map-detail-city">${stop.name} <span class="mono" style="font-size:12px;color:var(--text-muted);">${stop.dates}</span></div>
          <div class="map-detail-note">${stop.note}</div>
        </div>
        <button type="button" class="small-btn" data-goto="${stop.dayId}">前往行程</button>
      `;
      box.querySelector("[data-goto]").addEventListener("click", () => scrollToId(stop.dayId));
    }

    mapRoot.querySelectorAll(".map-stop").forEach((g) => {
      g.addEventListener("click", () => selectCity(g.dataset.city));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectCity(g.dataset.city);
        }
      });
    });

    timelineRoot.querySelectorAll(".timeline-row").forEach((btn) => {
      btn.addEventListener("mouseenter", () => selectCity(btn.dataset.city));
      btn.addEventListener("click", () => {
        selectCity(btn.dataset.city);
        scrollToId(btn.dataset.day);
      });
    });

    document.getElementById("orig-map-btn").addEventListener("click", () => {
      openLightbox("assets/images/charts/route-map.png", "PDF 原版路線圖");
    });

    selectCity(activeCity);
  }

  // Pre-Trip Section
  function renderPrep() {
    // Main Chart: Temperature Floating Range Bars
    const tempRoot = document.getElementById("temp-root");
    const minDeg = -3.2;
    const maxDeg = 18.2;
    const toPct = (v) => ((v - minDeg) / (maxDeg - minDeg)) * 100;

    tempRoot.innerHTML = DATA.temperatures.map((t, idx) => {
      const l = toPct(t.low).toFixed(1);
      const r = toPct(t.high).toFixed(1);
      const w = (toPct(t.high) - toPct(t.low)).toFixed(1);
      return `
        <button type="button" class="temp-item ${idx === 0 ? "is-selected" : ""}">
          <div class="temp-grid">
            <div>
              <div class="temp-city">${t.city}</div>
              <div class="temp-dates mono">${t.dates}</div>
            </div>
            <div class="temp-axis-track">
              <span class="temp-span" style="left:${l}%;width:${w}%;"></span>
              <span class="temp-node low" style="left:${l}%;"></span>
              <span class="temp-node high" style="left:${r}%;"></span>
              <span class="temp-num low mono" style="left:${l}%;">${t.low}°</span>
              <span class="temp-num high mono" style="left:${r}%;">${t.high}°</span>
            </div>
          </div>
          <div class="temp-advice">${t.tip}</div>
        </button>
      `;
    }).join("");

    tempRoot.querySelectorAll(".temp-item").forEach((item) => {
      item.addEventListener("click", () => {
        const open = item.classList.contains("is-selected");
        tempRoot.querySelectorAll(".temp-item").forEach((el) => el.classList.remove("is-selected"));
        if (!open) item.classList.add("is-selected");
      });
    });

    document.getElementById("orig-temp-btn").addEventListener("click", () => {
      openLightbox("assets/images/charts/feb-temp.png", "2 月義大利各城市平均高低溫原圖");
    });

    // Secondary Narrow List: Bus Distances
    document.getElementById("bus-root").innerHTML = DATA.busDistances.map((d) => {
      const pct = Math.min(100, (d.km / 300) * 100).toFixed(1);
      return `
        <div class="bus-row ${d.long ? "is-long" : ""}">
          <div class="bus-row-top">
            <span class="bus-route"><span class="bus-date mono">${d.date}</span>${d.route}</span>
            <span class="bus-km mono">${d.km} km</span>
          </div>
          <div class="bus-track"><div class="bus-fill" style="width:${pct}%;"></div></div>
        </div>
      `;
    }).join("");

    document.getElementById("orig-bus-btn").addEventListener("click", () => {
      openLightbox("assets/images/charts/bus-distance.png", "每日長途遊覽車程原圖");
    });

    // Stat Cards (Numbers only + comparison)
    const statsRoot = document.getElementById("stats-root");
    statsRoot.innerHTML = DATA.moneyStats.map((s) => `
      <button type="button" class="stat-card" data-eur="${s.eur}">
        <span class="stat-label">${s.warn ? '<i class="status-dot" aria-hidden="true"></i>' : ""}${s.label}</span>
        <span class="stat-figure mono">${s.figure}</span>
        <span class="stat-compare">${s.compare}</span>
      </button>
    `).join("");

    const eurEl = document.getElementById("conv-eur");
    const twdEl = document.getElementById("conv-twd");
    const rate = DATA.meta.eurRate;

    eurEl.addEventListener("input", () => {
      const v = parseFloat(eurEl.value);
      twdEl.value = Number.isFinite(v) ? Math.round(v * rate) : "";
    });
    twdEl.addEventListener("input", () => {
      const v = parseFloat(twdEl.value);
      eurEl.value = Number.isFinite(v) ? (v / rate).toFixed(1).replace(/\.0$/, "") : "";
    });

    statsRoot.querySelectorAll(".stat-card").forEach((card) => {
      card.addEventListener("click", () => {
        const eur = parseFloat(card.dataset.eur);
        eurEl.value = eur;
        twdEl.value = Math.round(eur * rate);
      });
    });

    // Prep Notes
    document.getElementById("prep-notes-root").innerHTML = DATA.prepCards.map((n) => `
      <div class="note-block">
        <div class="note-title">${n.warn ? '<i class="status-dot" aria-hidden="true"></i>' : ""}${n.title}</div>
        <div class="note-body">${n.body}</div>
      </div>
    `).join("");

    renderChecklist();
  }

  function renderChecklist() {
    const root = document.getElementById("checklist-root");
    document.getElementById("check-count").textContent = `${checkedIds.size} / ${DATA.checklist.length}`;

    root.innerHTML = DATA.checklist.map((c) => {
      const done = checkedIds.has(c.id);
      return `
        <div class="check-item ${done ? "is-done" : ""}" data-cid="${c.id}" role="checkbox" aria-checked="${done}" tabindex="0">
          <span class="check-box">${done ? ICONS.check : ""}</span>
          <span class="check-text">${c.text}</span>
        </div>
      `;
    }).join("");

    root.querySelectorAll(".check-item").forEach((row) => {
      const toggle = () => {
        const id = row.dataset.cid;
        if (checkedIds.has(id)) checkedIds.delete(id);
        else checkedIds.add(id);
        writeStore("italy2027_checklist", Array.from(checkedIds));
        renderChecklist();
      };
      row.addEventListener("click", toggle);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    });
  }

  // Daily Itinerary
  function renderDays() {
    const mobileBar = document.getElementById("mobile-daybar-root");
    const desktopRail = document.getElementById("desktop-rail-root");
    const daysRoot = document.getElementById("days-root");

    mobileBar.innerHTML = DATA.days.map((d, i) => `
      <button type="button" class="day-tab mono ${i === 0 ? "is-active" : ""}" data-day-jump="${d.id}">${d.shortLabel}</button>
    `).join("");

    desktopRail.innerHTML = DATA.days.map((d, i) => `
      <button type="button" class="rail-btn ${i === 0 ? "is-active" : ""}" data-day-jump="${d.id}">
        <span class="rail-node" aria-hidden="true"></span>
        <span>${d.shortLabel}</span>
      </button>
    `).join("");

    document.querySelectorAll("[data-day-jump]").forEach((btn) => {
      btn.addEventListener("click", () => scrollToId(btn.dataset.dayJump));
    });

    let lastPart = "";
    const out = [];

    DATA.days.forEach((day) => {
      if (day.part.includes("·") && day.part !== lastPart) {
        lastPart = day.part;
        out.push(`<div class="part-divider">${day.part}</div>`);
      }

      const tagsHtml = (day.metaTags || []).map((t) => `<span class="quiet-tag mono">${t}</span>`).join("");
      const linksHtml = (day.links || []).map((l) => `
        <a class="link-btn" href="${l.url}" target="_blank" rel="noopener noreferrer">
          <span>${l.label}</span>${ICONS.arrowUpRight}
        </a>
      `).join("");

      const transportHtml = day.transport ? `
        <div class="route-strip">
          <span class="route-strip-mark ${day.mode === "rail" ? "is-rail" : ""}" aria-hidden="true"></span>
          <span>${day.transport}</span>
        </div>
      ` : "";

      const imgs = day.images || [];
      const countCls = imgs.length >= 3 ? "count-3" : imgs.length === 2 ? "count-2" : "";
      const photosHtml = imgs.length ? `
        <div class="photo-grid ${countCls}">
          ${imgs.map((img) => `
            <figure class="photo-item" data-zoom-src="${img.src}" data-zoom-cap="${img.caption}">
              <img src="${img.src}" alt="${img.caption}" loading="lazy">
              <figcaption>${img.caption}</figcaption>
            </figure>
          `).join("")}
        </div>
      ` : "";

      const copyHtml = (day.paragraphs || []).map((p) => `<p>${p}</p>`).join("");

      const notesHtml = (day.callouts || []).map((c) => `
        <div class="day-note">
          <div class="day-note-label">${c.warn ? '<i class="status-dot" aria-hidden="true"></i>' : ""}${c.label}</div>
          <div class="day-note-body">${c.body}</div>
        </div>
      `).join("");

      const hotelsHtml = (day.hotels || []).map((h) => `
        <a class="hotel-row ${h.image ? "" : "no-photo"}" href="${h.url}" target="_blank" rel="noopener noreferrer">
          ${h.image ? `<img class="hotel-img" src="${h.image}" alt="${h.name}" loading="lazy">` : ""}
          <div>
            <div class="hotel-title-line">
              <span class="hotel-title">${h.name}</span>
              <span class="hotel-tier mono">${h.tier}</span>
            </div>
            <div class="hotel-summary">${h.desc}</div>
          </div>
          <span class="hotel-ext">${ICONS.arrowUpRight}</span>
        </a>
      `).join("");

      const logisticsHtml = (day.meals || hotelsHtml) ? `
        <div class="day-logistics">
          ${day.meals ? `<div class="meals-text">${day.meals}</div>` : ""}
          ${day.hotelNote ? `<div class="hotel-caption">${day.hotelNote}</div>` : ""}
          ${hotelsHtml ? `<div class="hotels-grid">${hotelsHtml}</div>` : ""}
        </div>
      ` : "";

      out.push(`
        <article class="day-card" id="${day.id}">
          <div class="day-head-meta">
            <span class="day-date-str mono">${day.date}</span>
            ${tagsHtml ? `<div class="day-tags">${tagsHtml}</div>` : ""}
          </div>
          <h3 class="day-heading">${day.title}</h3>
          ${linksHtml ? `<div class="day-links">${linksHtml}</div>` : ""}
          ${transportHtml}
          ${photosHtml}
          <div class="day-copy">${copyHtml}</div>
          ${notesHtml ? `<div class="day-notes">${notesHtml}</div>` : ""}
          ${logisticsHtml}
        </article>
      `);
    });

    daysRoot.innerHTML = out.join("");

    daysRoot.querySelectorAll("[data-zoom-src]").forEach((el) => {
      el.addEventListener("click", () => openLightbox(el.dataset.zoomSrc, el.dataset.zoomCap));
    });
  }

  // Souvenirs & Wishlist
  function renderSouvenirs() {
    document.getElementById("souv-rules-root").innerHTML = `
      <div class="note-block">
        <div class="note-title"><i class="status-dot" aria-hidden="true"></i>帶回台灣入境檢疫規定</div>
        <div class="note-body">${DATA.souvenirRules.customs}</div>
      </div>
      <div class="note-block">
        <div class="note-title">液體託運提醒</div>
        <div class="note-body">${DATA.souvenirRules.liquids}</div>
      </div>
    `;
    updateSouvenirs();
  }

  function updateSouvenirs() {
    const catsRoot = document.getElementById("souv-cats-root");
    const listRoot = document.getElementById("souv-list-root");

    catsRoot.innerHTML = DATA.souvenirCategories.map((c) => {
      const text = c.id === "saved" ? `${c.name} ${savedIds.size}` : c.name;
      return `<button type="button" class="cat-btn ${activeCat === c.id ? "is-active" : ""}" data-cat="${c.id}">${text}</button>`;
    }).join("");

    catsRoot.querySelectorAll(".cat-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        updateSouvenirs();
      });
    });

    let items = DATA.souvenirs;
    if (activeCat === "saved") {
      items = DATA.souvenirs.filter((s) => savedIds.has(s.id));
    } else if (activeCat !== "all") {
      items = DATA.souvenirs.filter((s) => s.cat === activeCat);
    }

    if (items.length === 0) {
      listRoot.innerHTML = `<div class="empty-state">尚未收藏伴手禮。點選品項右側書籤即可加入收藏清單。</div>`;
      return;
    }

    const groups = [];
    const map = new Map();
    items.forEach((it) => {
      if (!map.has(it.city)) {
        const arr = [];
        map.set(it.city, arr);
        groups.push({ city: it.city, items: arr });
      }
      map.get(it.city).push(it);
    });

    listRoot.innerHTML = groups.map((g) => `
      <div class="souv-city-group">
        <h3 class="souv-city-heading">${g.city}</h3>
        ${g.items.map((it) => {
          const saved = savedIds.has(it.id);
          return `
            <div class="souv-row ${it.image ? "" : "no-photo"}" id="${it.id}">
              ${it.image ? `<img class="souv-img" src="${it.image}" alt="${it.name}" loading="lazy" data-zoom-src="${it.image}" data-zoom-cap="${it.city} · ${it.name}">` : ""}
              <div>
                <div class="souv-head">
                  <span class="souv-name">${it.name}</span>
                  ${it.tag ? `<span class="quiet-tag">${it.tag}</span>` : ""}
                </div>
                <div class="souv-price mono">${it.price}</div>
                <div class="souv-desc">${it.desc}</div>
              </div>
              <button type="button" class="bookmark-btn ${saved ? "is-saved" : ""}" data-bmk="${it.id}" aria-label="${saved ? "移除收藏" : "加入收藏"}">
                ${saved ? ICONS.bookmarkFilled : ICONS.bookmark}
              </button>
            </div>
          `;
        }).join("")}
      </div>
    `).join("");

    listRoot.querySelectorAll("[data-bmk]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.bmk;
        if (savedIds.has(id)) savedIds.delete(id);
        else savedIds.add(id);
        writeStore("italy2027_souvenirs", Array.from(savedIds));
        updateSouvenirs();
      });
    });

    listRoot.querySelectorAll("[data-zoom-src]").forEach((img) => {
      img.addEventListener("click", () => openLightbox(img.dataset.zoomSrc, img.dataset.zoomCap));
    });
  }

  // Sources
  function renderSources() {
    document.getElementById("sources-root").innerHTML = DATA.sources.map((s) => `<li>${s}</li>`).join("");
  }

  // Search
  function initSearch() {
    const toggleBtn = document.getElementById("search-toggle-btn");
    const drawer = document.getElementById("search-drawer");
    const input = document.getElementById("search-input");
    const closeBtn = document.getElementById("search-close-btn");
    const hitsRoot = document.getElementById("search-hits");

    const index = [];
    DATA.prepCards.forEach((p) => {
      index.push({ meta: "出發前先看", title: p.title, text: p.body.replace(/<[^>]+>/g, ""), target: "sec-prep" });
    });
    DATA.days.forEach((d) => {
      const text = [
        d.title,
        d.transport || "",
        ...(d.paragraphs || []),
        ...(d.callouts || []).map((c) => `${c.label} ${c.body}`),
        d.meals || "",
        ...(d.hotels || []).map((h) => `${h.name} ${h.desc}`)
      ].join(" ").replace(/<[^>]+>/g, "");
      index.push({ meta: d.date, title: d.title, text, target: d.id });
    });
    DATA.souvenirs.forEach((s) => {
      index.push({ meta: `伴手禮 · ${s.city}`, title: `${s.name}（${s.price}）`, text: s.desc, target: s.id, souvenir: true });
    });

    function run() {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        hitsRoot.innerHTML = "";
        return;
      }
      const matches = index.filter((it) =>
        it.title.toLowerCase().includes(q) ||
        it.text.toLowerCase().includes(q) ||
        it.meta.toLowerCase().includes(q)
      ).slice(0, 8);

      if (matches.length === 0) {
        hitsRoot.innerHTML = `<div class="search-hit"><span class="search-hit-snippet">查無符合項目，可嘗試搜尋：退稅、公廁、貢多拉、牛肚包、皮件、SMN</span></div>`;
        return;
      }

      hitsRoot.innerHTML = matches.map((m, idx) => `
        <button type="button" class="search-hit" data-hit="${idx}">
          <span class="search-hit-meta mono">${m.meta}</span>
          <span class="search-hit-title">${m.title}</span>
          <span class="search-hit-snippet">${m.text}</span>
        </button>
      `).join("");

      hitsRoot.querySelectorAll(".search-hit").forEach((btn) => {
        btn.addEventListener("click", () => {
          const hit = matches[parseInt(btn.dataset.hit, 10)];
          if (hit.souvenir && activeCat !== "all") {
            activeCat = "all";
            updateSouvenirs();
          }
          drawer.classList.remove("is-open");
          scrollToId(hit.target);
        });
      });
    }

    toggleBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      if (open) setTimeout(() => input.focus(), 40);
    });

    closeBtn.addEventListener("click", () => {
      input.value = "";
      hitsRoot.innerHTML = "";
      drawer.classList.remove("is-open");
    });

    input.addEventListener("input", run);
  }

  // Navigation & Scroll-Spy
  function initNav() {
    document.querySelectorAll("[data-nav-target]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const t = btn.dataset.navTarget;
        if (t === "top") window.scrollTo({ top: 0, behavior: "smooth" });
        else scrollToId(t);
      });
    });

    const secIds = ["sec-overview", "sec-prep", "sec-days", "sec-souvenirs", "sec-pdf"];
    const dayIds = DATA.days.map((d) => d.id);
    const mobileTrack = document.getElementById("mobile-daybar-root");

    let busy = false;
    window.addEventListener("scroll", () => {
      if (busy) return;
      busy = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY + 160;

        let activeSec = secIds[0];
        secIds.forEach((id) => {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= y) activeSec = id;
        });
        document.querySelectorAll("[data-spy-sec]").forEach((btn) => {
          btn.classList.toggle("is-active", btn.dataset.spySec === activeSec);
        });

        let activeDay = dayIds[0];
        dayIds.forEach((id) => {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= y + 40) activeDay = id;
        });

        document.querySelectorAll(".rail-btn").forEach((btn) => {
          btn.classList.toggle("is-active", btn.dataset.dayJump === activeDay);
        });

        mobileTrack.querySelectorAll(".day-tab").forEach((tab) => {
          const on = tab.dataset.dayJump === activeDay;
          if (on && !tab.classList.contains("is-active")) {
            tab.classList.add("is-active");
            const left = tab.offsetLeft - mobileTrack.clientWidth / 2 + tab.offsetWidth / 2;
            mobileTrack.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
          } else if (!on) {
            tab.classList.remove("is-active");
          }
        });

        busy = false;
      });
    }, { passive: true });
  }

  initTheme();
  initLightbox();
  renderOverview();
  renderPrep();
  renderDays();
  renderSouvenirs();
  renderSources();
  initSearch();
  initNav();
})();
