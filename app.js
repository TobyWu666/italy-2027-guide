(function () {
  "use strict";

  const DATA = window.ITALY_GUIDE_DATA;
  if (!DATA) return;

  // Clean inline SVG line icons matching the PDF's thin terracotta iconography
  const ICONS = {
    sun: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    search: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    download: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
    plane: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
    bus: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 11h16M8 15h.01M16 15h.01M6 18v3M18 18v3"/></svg>',
    train: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 11h14M9 15h.01M15 15h.01M8 18l-2 3M16 18l2 3"/></svg>',
    rail: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15h16a2 2 0 0 0-2-5l-4-4H6a2 2 0 0 0-2 2v7Z"/><path d="M3 19h18M8 15v4M15 15v4"/></svg>',
    boat: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 17c2 1.5 4.5 2 8 2h4c3.5 0 6-.5 8-2"/><path d="M4 14c3 2 13 2 16 0l1.5-4c-3 1.5-16 1.5-19 0L4 14Z"/><path d="M12 4v7"/></svg>',
    walk: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2"/><path d="m9 20 2-6-1-4 3-1 3 3M13 14l2 6"/></svg>',
    home: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10z"/></svg>',
    bolt: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h8l-1 8 10-12h-8l1-8z"/></svg>',
    coin: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M14.8 9A4 4 0 1 0 14.8 15M8 11h5M8 13h5"/></svg>',
    shield: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4M12 16h.01"/></svg>',
    cloud: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',
    clock: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    camera: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>',
    warn: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4M12 17h.01"/></svg>',
    chat: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    spark: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m16.2 7.8-2 6.4-6.4 2 2-6.4 6.4-2z"/></svg>',
    ext: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>',
    chevron: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    gift: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>',
    bookmark: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>',
    bookmarkFill: '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>',
    check: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
    close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>'
  };

  // Persistent state helpers
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  let checkedItems = new Set(loadJSON("italy2027_checklist", []));
  let savedSouvenirs = new Set(loadJSON("italy2027_souvenirs", []));
  let activeSouvenirCat = "all";
  let activeCityKey = "civita";

  // Smooth scroll helper (never uses scrollIntoView per web-design-engineer spec)
  function scrollToElementId(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const headerOffset = 114;
    const y = el.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }

  // Theme initialization & toggle
  function applyTheme(theme, persist) {
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#131210" : "#FAF8F4");
    }
    document.querySelectorAll(".theme-opt").forEach((btn) => {
      const active = btn.dataset.setTheme === theme;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    if (persist) {
      try {
        localStorage.setItem("italy2027_theme", theme);
      } catch (_) {}
    }
  }

  function initTheme() {
    let stored = null;
    try {
      stored = localStorage.getItem("italy2027_theme");
    } catch (_) {}
    if (stored === "light" || stored === "dark") {
      applyTheme(stored, false);
    } else {
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      applyTheme(prefersDark ? "dark" : "light", false);
    }

    document.querySelectorAll(".theme-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTheme(btn.dataset.setTheme, true);
      });
    });
  }

  // Lightbox
  const lightboxEl = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCap = document.getElementById("lightbox-caption");

  function openLightbox(src, caption) {
    if (!lightboxEl || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || "行程圖片預覽";
    lightboxCap.textContent = caption || "";
    lightboxEl.classList.add("is-open");
    lightboxEl.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.classList.remove("is-open");
    lightboxEl.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  }

  function initLightbox() {
    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    lightboxEl.addEventListener("click", (e) => {
      if (e.target === lightboxEl) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightboxEl.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }

  // Render Interactive Italy SVG Map + 10-Day Timeline
  function renderOverview() {
    const mapContainer = document.getElementById("interactive-map-root");
    const timelineContainer = document.getElementById("timeline-list-root");

    const stopsByKey = {};
    DATA.mapStops.forEach((s) => {
      stopsByKey[s.key] = s;
    });

    // Stylized Italy peninsula + Sicily + Sardinia + curved route arcs
    const stopNodesSvg = DATA.mapStops.map((s) => {
      const dx = s.labelPos === "left" ? -11 : 11;
      const anchor = s.labelPos === "left" ? "end" : "start";
      return `
        <g class="map-stop-group ${s.key === activeCityKey ? "is-active" : ""}" data-city-key="${s.key}" tabindex="0" role="button" aria-label="${s.name} ${s.dates}">
          <circle cx="${s.x}" cy="${s.y}" r="18" fill="transparent"></circle>
          <circle class="map-stop-dot" cx="${s.x}" cy="${s.y}" r="5.5"></circle>
          <text class="map-stop-name" x="${s.x + dx}" y="${s.y + 1}" text-anchor="${anchor}">${s.name}</text>
          <text class="map-stop-date" x="${s.x + dx}" y="${s.y + 14}" text-anchor="${anchor}">${s.dates}</text>
        </g>
      `;
    }).join("");

    mapContainer.innerHTML = `
      <svg class="map-svg-wrap" viewBox="0 0 360 410" aria-label="義大利 10 日路線互動地圖">
        <!-- Stylized Italian Peninsula & Islands -->
        <path d="M84,66 L132,52 L192,48 L266,64 L296,94 L274,132 L254,142 L262,188 L286,232 L322,286 L342,312 L328,328 L306,312 L294,348 L272,368 L256,356 L264,324 L236,298 L208,278 L184,244 L158,214 L132,182 L106,168 L84,146 L76,104 Z"
              fill="var(--map-land)" stroke="var(--map-land-stroke)" stroke-width="1.5" stroke-linejoin="round"/>
        <!-- Sicily -->
        <path d="M214,376 L268,372 L258,400 L216,394 Z"
              fill="var(--map-land)" stroke="var(--map-land-stroke)" stroke-width="1.4" stroke-linejoin="round"/>
        <!-- Sardinia -->
        <path d="M74,262 L104,260 L108,318 L76,320 Z"
              fill="var(--map-land)" stroke="var(--map-land-stroke)" stroke-width="1.4" stroke-linejoin="round"/>

        <!-- Solid Tour Bus Routes -->
        <path d="M236,342 Q232,316 222,294 Q188,256 164,214 Q146,196 138,174 Q134,142 146,112"
              fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M204,210 Q198,232 202,252 Q216,300 236,342"
              fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linecap="round"/>

        <!-- Dashed High-Speed Rail Routes (Milan -> Venice -> Florence) -->
        <path d="M146,112 Q198,96 248,118"
              fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-dasharray="5 5" stroke-linecap="round"/>
        <path d="M248,118 Q232,168 204,210"
              fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-dasharray="5 5" stroke-linecap="round"/>

        ${stopNodesSvg}
      </svg>

      <div class="map-legend">
        <div class="legend-items">
          <span><i class="legend-line"></i>遊覽車</span>
          <span><i class="legend-line dashed"></i>高速鐵路</span>
        </div>
        <button type="button" class="text-link-btn" id="open-orig-map-btn">檢視 PDF 原版路線圖</button>
      </div>

      <div class="map-active-card" id="map-active-card"></div>
    `;

    function updateActiveMapCard(cityKey) {
      const normalized = cityKey === "vatican" ? "rome" : cityKey;
      const stop = stopsByKey[normalized] || DATA.mapStops[0];
      activeCityKey = stop.key;

      mapContainer.querySelectorAll(".map-stop-group").forEach((g) => {
        g.classList.toggle("is-active", g.dataset.cityKey === stop.key);
      });
      timelineContainer.querySelectorAll(".timeline-row").forEach((r) => {
        const rk = r.dataset.cityKey === "vatican" ? "rome" : r.dataset.cityKey;
        r.classList.toggle("is-active", rk === stop.key);
      });

      const card = document.getElementById("map-active-card");
      card.innerHTML = `
        <div class="map-active-info">
          <div class="map-active-title">${stop.name}（${stop.dates}）</div>
          <div class="map-active-note">${stop.note}</div>
        </div>
        <button type="button" class="map-jump-btn" data-jump-day="${stop.dayId}">看攻略</button>
      `;
      card.querySelector("[data-jump-day]").addEventListener("click", () => {
        scrollToElementId(stop.dayId);
      });
    }

    timelineContainer.innerHTML = DATA.overviewTimeline.map((row) => `
      <button type="button" class="timeline-row" data-day-id="${row.dayId}" data-city-key="${row.cityKey}">
        <span class="timeline-icon-circle">${ICONS[row.icon] || ICONS.walk}</span>
        <span class="timeline-date">${row.date} ${row.dow}</span>
        <span class="timeline-summary">${row.summary}</span>
        <span class="timeline-arrow">${ICONS.chevron}</span>
      </button>
    `).join("");

    mapContainer.querySelectorAll(".map-stop-group").forEach((g) => {
      g.addEventListener("click", () => updateActiveMapCard(g.dataset.cityKey));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          updateActiveMapCard(g.dataset.cityKey);
        }
      });
    });

    timelineContainer.querySelectorAll(".timeline-row").forEach((btn) => {
      btn.addEventListener("mouseenter", () => updateActiveMapCard(btn.dataset.cityKey));
      btn.addEventListener("click", () => {
        updateActiveMapCard(btn.dataset.cityKey);
        scrollToElementId(btn.dataset.dayId);
      });
    });

    document.getElementById("open-orig-map-btn").addEventListener("click", () => {
      openLightbox("assets/images/charts/route-map.png", "PDF 原版路線圖（Natural Earth 公有領域資料繪製）");
    });

    updateActiveMapCard(activeCityKey);
  }

  // Render Pre-Trip Section (Temperature Chart, Prep Cards, Money & Converter, Bus Distances, Checklist)
  function renderPrep() {
    // 1. Temperature floating range bars (-2 to 17°C domain so labels have room on 320px screens)
    const tempRoot = document.getElementById("temp-chart-root");
    const minScale = -3.2;
    const maxScale = 18.2;
    const pct = (deg) => ((deg - minScale) / (maxScale - minScale)) * 100;

    tempRoot.innerHTML = DATA.temperatures.map((t, idx) => {
      const leftPct = pct(t.low).toFixed(1);
      const rightPct = pct(t.high).toFixed(1);
      const widthPct = (pct(t.high) - pct(t.low)).toFixed(1);
      return `
        <button type="button" class="temp-row ${idx === 0 ? "is-selected" : ""}" data-temp-idx="${idx}">
          <div class="temp-row-main">
            <div>
              <div class="temp-city-name">${t.city}</div>
              <div class="temp-city-dates">${t.dates}</div>
            </div>
            <div class="temp-track">
              <span class="temp-bar" style="left:${leftPct}%; width:${widthPct}%;"></span>
              <span class="temp-point low" style="left:${leftPct}%;"></span>
              <span class="temp-point high" style="left:${rightPct}%;"></span>
              <span class="temp-val low" style="left:${leftPct}%;">${t.low}°</span>
              <span class="temp-val high" style="left:${rightPct}%;">${t.high}°</span>
            </div>
          </div>
          <div class="temp-tip-box">${t.tip}</div>
        </button>
      `;
    }).join("");

    tempRoot.querySelectorAll(".temp-row").forEach((row) => {
      row.addEventListener("click", () => {
        const already = row.classList.contains("is-selected");
        tempRoot.querySelectorAll(".temp-row").forEach((r) => r.classList.remove("is-selected"));
        if (!already) row.classList.add("is-selected");
      });
    });

    document.getElementById("open-orig-temp-btn").addEventListener("click", () => {
      openLightbox("assets/images/charts/feb-temp.png", "2 月義大利各城市平均高低溫（資料來源：義大利空軍氣象局均值）");
    });

    // 2. Prep callout cards
    document.getElementById("prep-cards-root").innerHTML = DATA.prepCards.map((c) => `
      <div class="callout-box ${c.tone === "warn" ? "tone-warn" : ""}">
        <div class="callout-head">${ICONS[c.icon] || ICONS.spark}<span>${c.title}</span></div>
        <div class="callout-body">${c.body}</div>
      </div>
    `).join("");

    // 3. Money numbers grid + live EUR <-> TWD calculator
    const moneyRoot = document.getElementById("money-grid-root");
    moneyRoot.innerHTML = DATA.moneyCards.map((m) => `
      <button type="button" class="money-card ${m.type === "fine" ? "is-fine" : ""}" data-eur="${m.eur}">
        <div class="money-label">${m.type === "fine" ? "違規罰款 · " : ""}${m.label}</div>
        <div class="money-value">${m.value}</div>
        <div class="money-sub">${m.sub}</div>
      </button>
    `).join("");

    const eurInput = document.getElementById("calc-eur");
    const twdInput = document.getElementById("calc-twd");
    const rate = DATA.meta.eurRate;

    eurInput.addEventListener("input", () => {
      const val = parseFloat(eurInput.value);
      twdInput.value = Number.isFinite(val) ? Math.round(val * rate) : "";
    });
    twdInput.addEventListener("input", () => {
      const val = parseFloat(twdInput.value);
      eurInput.value = Number.isFinite(val) ? (val / rate).toFixed(1).replace(/\.0$/, "") : "";
    });

    moneyRoot.querySelectorAll(".money-card").forEach((card) => {
      card.addEventListener("click", () => {
        const eur = parseFloat(card.dataset.eur);
        eurInput.value = eur;
        twdInput.value = Math.round(eur * rate);
      });
    });

    // 4. Daily Bus Distance Chart
    const distRoot = document.getElementById("dist-chart-root");
    distRoot.innerHTML = DATA.busDistances.map((d) => {
      const widthPct = Math.min(100, (d.km / 300) * 100).toFixed(1);
      return `
        <div class="dist-item ${d.long ? "is-long" : ""}">
          <div class="dist-meta">
            <span class="dist-route"><span class="dist-date">${d.date}</span>${d.route}</span>
            <span class="dist-km">${d.km} 公里${d.long ? "（約 3h+）" : ""}</span>
          </div>
          <div class="dist-bar-bg">
            <div class="dist-bar-fill" style="width:${widthPct}%;"></div>
          </div>
        </div>
      `;
    }).join("");

    document.getElementById("open-orig-dist-btn").addEventListener("click", () => {
      openLightbox("assets/images/charts/bus-distance.png", "每日長途遊覽車程一覽（2/2 米蘭→威尼斯、2/4 威尼斯→佛羅倫斯改搭高鐵）");
    });

    // 5. Packing Checklist
    renderChecklist();
  }

  function renderChecklist() {
    const listEl = document.getElementById("checklist-items-root");
    const progEl = document.getElementById("checklist-progress");
    progEl.textContent = `${checkedItems.size} / ${DATA.checklist.length} 已勾選`;

    listEl.innerHTML = DATA.checklist.map((item) => {
      const done = checkedItems.has(item.id);
      return `
        <div class="check-row ${done ? "is-checked" : ""}" data-check-id="${item.id}" role="checkbox" aria-checked="${done}" tabindex="0">
          <span class="check-box">${done ? ICONS.check : ""}</span>
          <span class="check-label">${item.text}</span>
        </div>
      `;
    }).join("");

    listEl.querySelectorAll(".check-row").forEach((row) => {
      const toggle = () => {
        const id = row.dataset.checkId;
        if (checkedItems.has(id)) checkedItems.delete(id);
        else checkedItems.add(id);
        saveJSON("italy2027_checklist", Array.from(checkedItems));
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

  // Render Day Strip + Daily Itinerary Cards
  function renderDays() {
    const stripRoot = document.getElementById("day-strip-root");
    const daysRoot = document.getElementById("days-articles-root");

    stripRoot.innerHTML = DATA.days.map((d, idx) => `
      <button type="button" class="day-pill ${idx === 0 ? "is-active" : ""}" data-pill-day="${d.id}">
        ${d.shortLabel}
      </button>
    `).join("");

    stripRoot.querySelectorAll(".day-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        scrollToElementId(pill.dataset.pillDay);
      });
    });

    let lastPart = "";
    const blocks = [];

    DATA.days.forEach((day) => {
      if (day.part.includes("·") && day.part !== lastPart) {
        lastPart = day.part;
        blocks.push(`
          <div class="part-banner">
            <div class="part-label">${day.part}</div>
          </div>
        `);
      }

      const badgesHtml = (day.badges || []).map((b) => `<span class="badge-chip">${b}</span>`).join("");
      const linksHtml = (day.links || []).map((l) => `
        <a class="ext-chip" href="${l.url}" target="_blank" rel="noopener noreferrer">
          <span>${l.label}</span>${ICONS.ext}
        </a>
      `).join("");

      const imgs = day.images || [];
      const galleryCols = imgs.length >= 3 ? "cols-3" : imgs.length === 2 ? "cols-2" : "";
      const galleryHtml = imgs.length ? `
        <div class="day-gallery ${galleryCols}">
          ${imgs.map((img) => `
            <figure class="photo-figure" data-zoom-src="${img.src}" data-zoom-cap="${img.caption}">
              <img src="${img.src}" alt="${img.caption}" loading="lazy">
              <figcaption class="photo-caption">${img.caption}</figcaption>
            </figure>
          `).join("")}
        </div>
      ` : "";

      const transportHtml = day.transport ? `
        <div class="day-transport">
          ${ICONS.bus}
          <span>${day.transport}</span>
        </div>
      ` : "";

      const proseHtml = (day.paragraphs || []).map((p) => `<p>${p}</p>`).join("");

      const calloutIconMap = {
        photo: { icon: "camera", cls: "tone-photo" },
        warn: { icon: "warn", cls: "tone-warn" },
        traveler: { icon: "chat", cls: "tone-traveler" },
        spare: { icon: "spark", cls: "" },
        tip: { icon: "spark", cls: "" }
      };

      const calloutsHtml = (day.callouts || []).map((c) => {
        const cfg = calloutIconMap[c.type] || calloutIconMap.tip;
        return `
          <div class="callout-box ${cfg.cls}">
            <div class="callout-head">${ICONS[cfg.icon]}<span>${c.title}</span></div>
            <div class="callout-body">${c.body}</div>
          </div>
        `;
      }).join("");

      const hotelsHtml = (day.hotels || []).map((h) => {
        const starText = h.stars > 0 ? `${"★".repeat(h.stars)} ${h.stars === 5 ? "五星" : "四星"}` : "星級待旅行社確認";
        return `
          <a class="hotel-card ${h.image ? "" : "no-img"}" href="${h.url}" target="_blank" rel="noopener noreferrer">
            ${h.image ? `<img class="hotel-thumb" src="${h.image}" alt="${h.name}" loading="lazy">` : ""}
            <div>
              <div class="hotel-name">${h.name}</div>
              <div class="hotel-stars">${starText}</div>
              <div class="hotel-desc">${h.desc}</div>
            </div>
          </a>
        `;
      }).join("");

      const footerHtml = (day.meals || hotelsHtml) ? `
        <div class="day-footer-meta">
          ${day.meals ? `<div class="meals-line">${day.meals}</div>` : ""}
          ${day.hotelNote ? `<div class="hotel-note">${day.hotelNote}</div>` : ""}
          ${hotelsHtml ? `<div class="hotel-list">${hotelsHtml}</div>` : ""}
        </div>
      ` : "";

      blocks.push(`
        <article class="day-article" id="${day.id}">
          <div class="day-date">${day.date}</div>
          <h3 class="day-title serif">${day.title}</h3>
          ${(badgesHtml || linksHtml) ? `<div class="day-links-row">${badgesHtml}${linksHtml}</div>` : ""}
          ${galleryHtml}
          ${transportHtml}
          <div class="day-prose">${proseHtml}</div>
          <div class="callout-stack" style="margin-bottom:0;">${calloutsHtml}</div>
          ${footerHtml}
        </article>
      `);
    });

    daysRoot.innerHTML = blocks.join("");

    daysRoot.querySelectorAll("[data-zoom-src]").forEach((fig) => {
      fig.addEventListener("click", () => {
        openLightbox(fig.dataset.zoomSrc, fig.dataset.zoomCap);
      });
    });
  }

  // Render Souvenirs + Filter + Wishlist
  function renderSouvenirs() {
    document.getElementById("souvenir-rules-root").innerHTML = `
      <div class="callout-box tone-warn">
        <div class="callout-head">${ICONS.shield}<span>帶回台灣海關檢疫規定</span></div>
        <div class="callout-body">${DATA.souvenirRules.customs}</div>
      </div>
      <div class="callout-box">
        <div class="callout-head">${ICONS.warn}<span>液體與玻璃瓶託運提醒</span></div>
        <div class="callout-body">${DATA.souvenirRules.liquids}</div>
      </div>
    `;

    updateSouvenirView();
  }

  function updateSouvenirView() {
    const filterRoot = document.getElementById("souvenir-filter-root");
    const listRoot = document.getElementById("souvenir-list-root");

    filterRoot.innerHTML = DATA.souvenirCategories.map((cat) => {
      const label = cat.id === "saved" ? `${cat.name} (${savedSouvenirs.size})` : cat.name;
      return `
        <button type="button" class="filter-pill ${activeSouvenirCat === cat.id ? "is-active" : ""}" data-souv-cat="${cat.id}">
          ${label}
        </button>
      `;
    }).join("");

    filterRoot.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSouvenirCat = btn.dataset.souvCat;
        updateSouvenirView();
      });
    });

    let filtered = DATA.souvenirs;
    if (activeSouvenirCat === "saved") {
      filtered = DATA.souvenirs.filter((s) => savedSouvenirs.has(s.id));
    } else if (activeSouvenirCat !== "all") {
      filtered = DATA.souvenirs.filter((s) => s.cat === activeSouvenirCat);
    }

    if (filtered.length === 0) {
      listRoot.innerHTML = `
        <div class="empty-saved">
          尚未收藏任何伴手禮。點擊右側書籤圖示即可將想買的名產加入「必買清單」！
        </div>
      `;
      return;
    }

    // Group by city preserving order
    const groups = [];
    const byCity = new Map();
    filtered.forEach((item) => {
      if (!byCity.has(item.city)) {
        const arr = [];
        byCity.set(item.city, arr);
        groups.push({ city: item.city, items: arr });
      }
      byCity.get(item.city).push(item);
    });

    listRoot.innerHTML = groups.map((g) => `
      <div class="souvenir-group">
        <div class="souvenir-group-head">
          ${ICONS.gift}
          <h3 class="souvenir-group-title">${g.city}</h3>
        </div>
        ${g.items.map((item) => {
          const isSaved = savedSouvenirs.has(item.id);
          return `
            <div class="souvenir-item ${item.image ? "" : "no-thumb"}" id="${item.id}">
              ${item.image ? `<img class="souvenir-thumb" src="${item.image}" alt="${item.name}" loading="lazy" data-zoom-src="${item.image}" data-zoom-cap="${item.city} · ${item.name}">` : ""}
              <div>
                <div class="souvenir-title-row">
                  <span class="souvenir-name">${item.name}</span>
                  ${item.tag ? `<span class="souvenir-tag">${item.tag}</span>` : ""}
                </div>
                <div class="souvenir-price">${item.price}</div>
                <div class="souvenir-desc">${item.desc}</div>
              </div>
              <button type="button" class="save-btn ${isSaved ? "is-saved" : ""}" data-save-id="${item.id}" aria-label="${isSaved ? "移除必買清單" : "加入必買清單"}" title="${isSaved ? "已加入必買" : "加入必買清單"}">
                ${isSaved ? ICONS.bookmarkFill : ICONS.bookmark}
              </button>
            </div>
          `;
        }).join("")}
      </div>
    `).join("");

    listRoot.querySelectorAll("[data-save-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.saveId;
        if (savedSouvenirs.has(id)) savedSouvenirs.delete(id);
        else savedSouvenirs.add(id);
        saveJSON("italy2027_souvenirs", Array.from(savedSouvenirs));
        updateSouvenirView();
      });
    });

    listRoot.querySelectorAll("[data-zoom-src]").forEach((img) => {
      img.addEventListener("click", () => {
        openLightbox(img.dataset.zoomSrc, img.dataset.zoomCap);
      });
    });
  }

  // Render Sources Footer
  function renderSources() {
    document.getElementById("sources-list-root").innerHTML = DATA.sources
      .map((s) => `<li>${s}</li>`)
      .join("");
  }

  // Instant Global Search
  function initSearch() {
    const toggleBtn = document.getElementById("search-toggle-btn");
    const barWrap = document.getElementById("search-bar-wrap");
    const input = document.getElementById("search-input");
    const clearBtn = document.getElementById("search-clear-btn");
    const resultsEl = document.getElementById("search-results");

    // Build search corpus
    const corpus = [];
    DATA.prepCards.forEach((c) => {
      corpus.push({
        tag: "行前必看",
        title: c.title,
        text: c.body.replace(/<[^>]+>/g, ""),
        targetId: "sec-prep"
      });
    });
    DATA.days.forEach((d) => {
      const fullText = [
        d.title,
        d.transport || "",
        ...(d.paragraphs || []),
        ...(d.callouts || []).map((c) => `${c.title} ${c.body}`),
        d.meals || "",
        ...(d.hotels || []).map((h) => `${h.name} ${h.desc}`)
      ].join(" ").replace(/<[^>]+>/g, "");
      corpus.push({
        tag: d.date,
        title: d.title,
        text: fullText,
        targetId: d.id
      });
    });
    DATA.souvenirs.forEach((s) => {
      corpus.push({
        tag: `伴手禮 · ${s.city}`,
        title: `${s.name}（${s.price}）`,
        text: s.desc,
        targetId: s.id,
        isSouvenir: true
      });
    });

    function runSearch() {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        resultsEl.innerHTML = "";
        return;
      }
      const hits = corpus.filter((item) =>
        item.title.toLowerCase().includes(q) ||
        item.text.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q)
      ).slice(0, 10);

      if (hits.length === 0) {
        resultsEl.innerHTML = `<div class="search-hit"><span class="search-hit-snippet">找不到包含「${q.replace(/[<>&"]/g, "")}」的內容，試試搜尋：退稅、公廁、貢多拉、牛肚包、皮件、SMN</span></div>`;
        return;
      }

      resultsEl.innerHTML = hits.map((h, i) => `
        <button type="button" class="search-hit" data-hit-idx="${i}">
          <span class="search-hit-tag">${h.tag}</span>
          <span class="search-hit-title">${h.title}</span>
          <span class="search-hit-snippet">${h.text}</span>
        </button>
      `).join("");

      resultsEl.querySelectorAll(".search-hit").forEach((btn) => {
        btn.addEventListener("click", () => {
          const hit = hits[parseInt(btn.dataset.hitIdx, 10)];
          if (hit.isSouvenir && activeSouvenirCat !== "all") {
            activeSouvenirCat = "all";
            updateSouvenirView();
          }
          barWrap.classList.remove("is-open");
          scrollToElementId(hit.targetId);
        });
      });
    }

    toggleBtn.addEventListener("click", () => {
      const open = barWrap.classList.toggle("is-open");
      if (open) {
        setTimeout(() => input.focus(), 40);
      }
    });

    clearBtn.addEventListener("click", () => {
      input.value = "";
      resultsEl.innerHTML = "";
      barWrap.classList.remove("is-open");
    });

    input.addEventListener("input", runSearch);
  }

  // Navigation & Scroll-Spy (Updates Top Nav, Mobile Bottom Bar & Sticky Day Strip)
  function initNavigation() {
    document.querySelectorAll("[data-nav-target]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const target = btn.dataset.navTarget;
        if (target) {
          e.preventDefault();
          if (target === "top") {
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else {
            scrollToElementId(target);
          }
        }
      });
    });

    const sectionIds = ["sec-overview", "sec-prep", "sec-days", "sec-souvenirs", "sec-pdf"];
    const dayIds = DATA.days.map((d) => d.id);
    const stripScroll = document.getElementById("day-strip-root");

    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const y = window.scrollY + 180;

        // Active main section
        let currentSec = sectionIds[0];
        sectionIds.forEach((id) => {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= y) currentSec = id;
        });

        document.querySelectorAll("[data-spy-sec]").forEach((btn) => {
          btn.classList.toggle("is-active", btn.dataset.spySec === currentSec);
        });

        // Active day pill
        let currentDay = dayIds[0];
        dayIds.forEach((id) => {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= y + 40) currentDay = id;
        });

        stripScroll.querySelectorAll(".day-pill").forEach((pill) => {
          const active = pill.dataset.pillDay === currentDay;
          if (active && !pill.classList.contains("is-active")) {
            pill.classList.add("is-active");
            const targetLeft = pill.offsetLeft - stripScroll.clientWidth / 2 + pill.offsetWidth / 2;
            stripScroll.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
          } else if (!active) {
            pill.classList.remove("is-active");
          }
        });

        ticking = false;
      });
    }, { passive: true });
  }

  // Boot
  initTheme();
  initLightbox();
  renderOverview();
  renderPrep();
  renderDays();
  renderSouvenirs();
  renderSources();
  initSearch();
  initNavigation();
})();
