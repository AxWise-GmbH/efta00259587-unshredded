/* ORQANIX v15 (dark #26282B) · EFTA00259587 - interactive comparison showcase.
   Data contract: ./data/showcase_data.json (parallel worker). */
"use strict";

(function () {
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const fmt = (n) => {
    if (n === null || n === undefined) return "-";
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  };
  const pct = (a, b) => (b ? Math.round((100 * a) / b * 10) / 10 : 0);

  const CAT_LABELS = {
    financial_billing: "Finances",
    receipts_petty_cash: "Receipts",
    redacted_form: "Redactions",
    flight_travel: "Aviation",
    printer_it: "Printers/IT",
    staff_maintenance: "Staff",
    photo_graphic: "Photos",
    mixed_document: "Mixed",
    sparse_fragment: "Fragments",
  };
  const QUICK_CHIPS = ["EPSON", "83 Esters", "Spirit", "Irrigation", "AA 943", "SPINACH", "Jan Notes", "sheet_004"];
  const BOOL_DEFS = [
    { key: "redaction", label: "FBI Redactions" },
    { key: "duplex", label: "Duplex" },
    { key: "rotate", label: "Auto-rotated" },
  ];

  const state = {
    data: null,
    sheets: [],
    filtered: [],
    cat: "all",
    tier: "all",
    q: "",
    bools: { redaction: false, duplex: false, rotate: false },
    sort: "id",
    preview: "duo",
    flagship: 0,
    fface: "front",
    fview: "slider",
    lb: { idx: 0, flipped: false, mode: "flip", zoom: 1, panX: 0, panY: 0, list: [] },
  };

  /* ---------------- boot ---------------- */
  const boot = $("#bootState");
  const bootMsg = $("#bootMsg");

  function showBootError(msg) {
    boot.hidden = false;
    boot.classList.add("is-error");
    bootMsg.textContent = msg;
    $("#app").setAttribute("aria-busy", "false");
  }

  fetch("./data/showcase_data.json?v=20261220-en2")
    .then((r) => {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then((data) => {
      if (!data || !Array.isArray(data.sheets)) throw new Error("Invalid data format");
      state.data = data;
      state.sheets = data.sheets;
      boot.hidden = true;
      $("#app").setAttribute("aria-busy", "false");
      initMetrics();
      initFlagships();
      initV15Sections();
      initGallery();
      initAudit();
      initLightbox();
      applyFilters();
    })
    .catch((err) => showBootError("Failed to load ./data/showcase_data.json: " + (err && err.message ? err.message : err)));

  /* ---------------- tier + pose helpers ---------------- */
  const POSE_LABELS = { "0": "F 0\u00B0", "1": "F 180\u00B0", "2": "B 0\u00B0", "3": "B 180\u00B0" };
  const TIER_FULL = { A: "A_sheet", B: "B_partial", C: "C_fragment" };

  function tierKey(qt) {
    return String(qt || "").startsWith("A") ? "a" : String(qt || "").startsWith("B") ? "b" : "c";
  }
  function tierShort(qt) {
    return qt === "A_sheet" ? "A" : qt === "B_partial" ? "B" : qt === "C_fragment" ? "C" : "?";
  }

  /* ---------------- metrics ---------------- */
  function initMetrics() {
    const a = state.data.assertions || {};
    const t = state.data.triage_stats || {};
    const qtc = t.quality_tier_counts || {};
    const total = a.n_sheets_total || state.sheets.length;
    const dups = t.duplex_sheets_count || 0;

    $("#navBadge").textContent = fmt(total) + " sheets · " + fmt(a.duplicates || 0) + " duplicates";
    $("#kpiSheets").textContent = fmt(total);
    $("#kpiDups").textContent = fmt(a.duplicates || 0);
    $("#kpiDuplex").textContent = pct(dups, total).toFixed(1) + "%";
    $("#kpiDuplexAbs").textContent = fmt(dups) + "/" + fmt(total);
    $("#kpiHelium").textContent = fmt(t.total_triaged || total) + "/" + fmt(total);
    $("#kpiRot").textContent = fmt(t.rotated_count || 0);
    $("#kpiRed").textContent = fmt(t.redaction_count || 0);

    const cA = qtc.A_sheet || 0, cB = qtc.B_partial || 0, cC = qtc.C_fragment || 0;
    const sum = Math.max(1, cA + cB + cC);
    const stack = $("#tierStack");
    stack.innerHTML = "";
    [["A", "A_sheet", cA], ["B", "B_partial", cB], ["C", "C_fragment", cC]].forEach(([k, fk, n]) => {
      const seg = document.createElement("div");
      seg.className = "tier-seg-bar t-" + k.toLowerCase();
      seg.style.width = (100 * n) / sum + "%";
      seg.title = "Tier " + k + ": " + n;
      stack.appendChild(seg);
    });
    $("#tierAN").textContent = fmt(cA);
    $("#tierBN").textContent = fmt(cB);
    $("#tierCN").textContent = fmt(cC);
    $("#honestCallout").innerHTML =
      "Honesty: <strong>" + fmt(a.n_orphans || 0) + "</strong> singletons kept in " +
      '<span class="mono">unassigned_orphans</span>, no forced duplicate pairing for prettier numbers.';

    $("#cmpSheets").textContent = fmt(total);
    $("#cmpDups").textContent = fmt(a.duplicates || 0);
    $("#cmpDuplex").textContent = pct(dups, total).toFixed(1) + "%";
    $("#cmpCover").textContent = fmt(a.n_placed) + " in sheets + " + fmt(a.n_orphans) + " orphans = " +
      fmt(a.total_accounted) + "/" + fmt(a.total_accounted);
    $("#cmpRotate").textContent = fmt(t.rotated_count || 0) + " lossless transpose";
    $("#cmpTiers").textContent = "A=" + cA + " / B=" + cB + " / C=" + cC;

    $$(".tier-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        setTier(btn.getAttribute("data-tier-jump"));
        $("#gallery").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  /* ---------------- flagships ---------------- */
  function initFlagships() {
    const flagships = state.data.flagships || [];
    if (!flagships.length) { $("#flagships").hidden = true; return; }
    const tabs = $("#flagTabs");
    flagships.forEach((f, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "flag-tab" + (i === 0 ? " is-active" : "");
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", i === 0 ? "true" : "false");
      b.textContent = f.tab_label || ("#" + f.sheet_id);
      b.addEventListener("click", () => {
        state.flagship = i;
        $$(".flag-tab", tabs).forEach((x, j) => {
          x.classList.toggle("is-active", j === i);
          x.setAttribute("aria-selected", j === i ? "true" : "false");
        });
        renderFlagship();
      });
      tabs.appendChild(b);
    });

    $$("[data-fview]").forEach((b) => b.addEventListener("click", () => {
      state.fview = b.getAttribute("data-fview");
      segActive("[data-fview]", b);
      renderFlagship();
    }));
    $$("[data-fface]").forEach((b) => b.addEventListener("click", () => {
      state.fface = b.getAttribute("data-fface");
      segActive("[data-fface]", b);
      renderFlagship();
    }));
    $$("[data-fzoom]").forEach((b) => b.addEventListener("click", () => {
      segActive("[data-fzoom]", b);
      const z = parseFloat(b.getAttribute("data-fzoom"));
      $("#stage").classList.toggle("zoomed", z > 1);
    }));
    $("#flagFlipBtn").addEventListener("click", () => {
      const f = flagships[state.flagship];
      const sheet = state.sheets.find((s) => String(s.sheet_id) === String(f.sheet_id));
      if (sheet) openLightbox(sheet.sheet_id, false);
    });

    initSlider();
    renderFlagship();
  }

  function segActive(sel, active) {
    $$(sel).forEach((x) => x.classList.toggle("is-active", x === active));
  }

  function renderFlagship() {
    const f = (state.data.flagships || [])[state.flagship];
    if (!f) return;
    const face = state.fface;
    const orq = face === "back" ? (f.orqanix_back_full || f.orqanix_back) : (f.orqanix_front_full || f.orqanix_front);
    const jsh = face === "back" ? f.jshred_back : f.jshred_front;
    const hasJsh = Boolean(jsh);

    $("#imgOrq").src = orq || "";
    $("#imgJsh").src = jsh || "";
    $("#layerJsh").hidden = !hasJsh;
    $("#stageNote").hidden = hasJsh || face !== "back";
    $("#sideOrq").src = orq || "";
    $("#sideJsh").src = jsh || "";
    $("#sideJsh").parentElement.style.visibility = hasJsh ? "" : "hidden";

    const slider = state.fview === "slider";
    $$(".stage-tag").forEach((t) => { t.hidden = !slider; });
    $("#layerOrq").hidden = !slider;
    $("#layerJsh").hidden = !slider || !hasJsh;
    $("#divider").hidden = !slider || !hasJsh;
    $("#sliderRange").hidden = !slider;
    $("#sideGrid").hidden = slider;

    const tele = $("#flagTelemetry");
    tele.innerHTML = "";
    const row = document.createElement("div");
    row.className = "tele-row";
    const cells = [
      ["Sheet", f.sheet_id], ["Tier", f.tier],
      ["Orqanix strips", fmt(f.orqanix_strips)], ["JShred strips", fmt(f.jshred_strips)],
      ["GT precision", f.precision_label || "-"], ["Duplex", f.duplex_label || "-"],
    ];
    cells.forEach(([lab, val]) => {
      const s = document.createElement("span");
      const l = document.createElement("span"); l.className = "lab"; l.textContent = lab + ": ";
      const v = document.createElement("span"); v.className = "val"; v.textContent = val;
      s.appendChild(l); s.appendChild(v); row.appendChild(s);
    });
    tele.appendChild(row);
    const note = document.createElement("p");
    note.className = "tele-honest";
    note.textContent = (f.summary_ru ? f.summary_ru + " " : "") + (f.honest_note_ru || "");
    tele.appendChild(note);
  }

  function initSlider() {
    const stage = $("#stage");
    const divider = $("#divider");
    const range = $("#sliderRange");
    let dragging = false;

    function setPos(p) {
      const clamped = Math.min(100, Math.max(0, p));
      stage.style.setProperty("--pos", clamped + "%");
      divider.style.setProperty("--pos", clamped + "%");
      range.value = String(Math.round(clamped));
      divider.setAttribute("aria-valuenow", String(Math.round(clamped)));
    }
    function fromEvent(e) {
      const r = stage.getBoundingClientRect();
      return ((e.clientX - r.left) / r.width) * 100;
    }
    stage.addEventListener("pointerdown", (e) => {
      if (state.fview !== "slider") return;
      dragging = true;
      stage.setPointerCapture(e.pointerId);
      setPos(fromEvent(e));
    });
    stage.addEventListener("pointermove", (e) => { if (dragging) setPos(fromEvent(e)); });
    stage.addEventListener("pointerup", (e) => { dragging = false; stage.releasePointerCapture(e.pointerId); });
    stage.addEventListener("pointercancel", () => { dragging = false; });
    divider.addEventListener("keydown", (e) => {
      const cur = parseFloat(range.value);
      if (e.key === "ArrowLeft") { setPos(cur - 2); e.preventDefault(); }
      if (e.key === "ArrowRight") { setPos(cur + 2); e.preventDefault(); }
    });
    range.addEventListener("input", () => setPos(parseFloat(range.value)));
    setPos(50);
  }


  /* ---------------- v15 dark sections (#26282B) ---------------- */
  const v15m = { list: [], idx: 0, back: false };

  function initV15Sections() {
    initHorizV15();
    initV81Dark();
    initDpiBarrier();
    initV15Modal();
  }

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  /* --- horizontal sheets v15 --- */
  function initHorizV15() {
    const list = (state.data.v15_horiz_sheets || []);
    if (!list.length) { $("#horiz-v15").hidden = true; return; }
    const g = state.data.v15_horiz_global || {};
    $("#horizBadge").textContent =
      g.badge_ru || (fmt(g.displayed_strips) + " horizontal strips · 0 duplicates · 0 overlaps") +
      " · " + fmt(g.unique_strips || 0) + "/" + fmt(g.total_strips || 0) + " unique strips (Win240+Epson+H1-H4)";
    const grid = $("#horizGrid");
    list.forEach((s, i) => {
      const card = el("article", "v15-card");
      const media = el("div", "vc-media");
      const img = document.createElement("img");
      img.loading = "lazy"; img.decoding = "async"; img.draggable = false;
      img.src = s.front_jpg || "";
      img.alt = s.title_ru || "";
      media.appendChild(img);
      media.addEventListener("click", () => openV15Modal(list, i, false));
      card.appendChild(media);

      const badges = el("div", "vc-badges");
      badges.appendChild(el("span", "vc-badge", fmt(s.strips) + " strips"));
      badges.appendChild(el("span", "vc-badge", fmt(s.back_strips) + " on back"));
      badges.appendChild(el("span", "vc-badge", s.pct_has_back + "% duplex"));
      badges.appendChild(el("span", "vc-badge", s.size[0] + "×" + s.size[1] + " px"));
      badges.appendChild(el("span", "vc-badge", s.background));
      card.appendChild(badges);

      card.appendChild(el("h3", "vc-title", s.title_ru || ""));
      if (Array.isArray(s.ocr) && s.ocr.length) {
        card.appendChild(el("p", "vc-ocr", "OCR: " + s.ocr.slice(0, 5).join(" · ")));
      }
      if (s.note_ru) card.appendChild(el("p", "vc-note", s.note_ru));

      const foot = el("div", "vc-foot");
      const bFlip = el("button", "btn btn-ink", "Front / Back");
      bFlip.type = "button";
      let back = false;
      bFlip.addEventListener("click", () => {
        back = !back;
        img.src = back ? (s.back_jpg || s.front_jpg) : (s.front_jpg || "");
      });
      foot.appendChild(bFlip);
      const bFull = el("button", "btn btn-ghost", "Full-size view");
      bFull.type = "button";
      bFull.addEventListener("click", () => openV15Modal(list, i, false));
      foot.appendChild(bFull);
      card.appendChild(foot);
      grid.appendChild(card);
    });
  }

  /* --- v8.1 dark pairs --- */
  function initV81Dark() {
    const pairs = state.data.v81_dark_pairs || [];
    if (!pairs.length) { $("#v81-dark").hidden = true; return; }
    const tabs = $("#v81Tabs");
    const view = $("#v81View");
    function select(i) {
      $$("#v81Tabs .seg-btn").forEach((b, j) => b.classList.toggle("is-active", j === i));
      const p = pairs[i];
      view.innerHTML = "";
      const media = el("div", "v81-media");
      const img = document.createElement("img");
      img.src = p.jpg || ""; img.alt = p.label_ru || ""; img.draggable = false;
      media.appendChild(img);
      view.appendChild(media);

      const m = el("div", "v81-metrics");
      const jsDesc = (p.jshred || []).map((j) => "#" + j.panel_id + " (" + fmt(j.pieces) + ")").join(" + ") || "-";
      [["Panel", p.key], ["Orqanix strips", fmt(p.strips)], ["JShred pieces", jsDesc], ["Dimensions", p.size[0] + "×" + p.size[1]], ["Background", p.background || "#26282B"]]
        .forEach(([lab, val]) => {
          const w = el("span");
          w.appendChild(el("span", "lab", lab + ": "));
          w.appendChild(el("span", "val", val));
          m.appendChild(w);
        });
      view.appendChild(m);
      view.appendChild(el("p", "v81-note", p.note_ru || ""));
      const link = el("div", "v81-link");
      const a = document.createElement("a");
      a.href = p.png_full || p.jpg || ""; a.target = "_blank"; a.rel = "noopener";
      a.textContent = "Full-res PNG ↗";
      link.appendChild(a);
      view.appendChild(link);
    }
    pairs.forEach((p, i) => {
      const b = el("button", "seg-btn" + (i === 0 ? " is-active" : ""), p.key + " · " + p.strips + " strips");
      b.type = "button"; b.setAttribute("role", "tab");
      b.addEventListener("click", () => select(i));
      tabs.appendChild(b);
    });
    select(0);
  }

  /* --- DPI barrier --- */
  function initDpiBarrier() {
    const d = state.data.dpi_barrier;
    if (!d) { $("#dpi-barrier").hidden = true; return; }
    const s = d.source_pdf, o = d.orqanix_cut, j = d.jshred_cut, e = d.epson_v15_4 || {};
    const rows = [
      ["Source", "EFTA00259587.pdf · 75.25 MB · 109 pages · single 96-DPI layer", "-"],
      ["Page resolution", s.page_px[0] + "×" + s.page_px[1] + " px · 96 DPI · " + s.mode + " · has-mask: " + s.has_mask, "~300 DPI"],
      ["Cut strip", o.strip_px[0] + "×" + o.strip_px[1] + " px", j.strip_px[0] + "×" + j.strip_px[1] + " px · " + j.area_ratio + "x more pixels"],
      ["Gradient p98", o.gradient_p98[0] + " / " + o.gradient_p98[1] + " (" + (o.scale_note || "") + ")", j.gradient_p98[0] + " / " + j.gradient_p98[1]],
      ["Laplacian", String(o.laplacian), String(j.laplacian)],
      ["Epson v15.4", fmt(e.p1_strips) + " pages 1/4 + " + fmt(e.p2_4_strips) + " pages 2/4-4/4 = " + fmt(e.total) + " strips · " + fmt(e.duplicates) + " duplicates · " + (e.precision || ""), "-"],
    ];
    const table = $("#dpiTable");
    table.innerHTML = "";
    const thead = el("thead");
    const htr = el("tr");
    ["Metric", "Orqanix (96 DPI scan)", "JShred (~300 DPI)"].forEach((t) => htr.appendChild(el("th", null, t)));
    thead.appendChild(htr);
    table.appendChild(thead);
    const tb = el("tbody");
    rows.forEach(([a, b, c]) => {
      const tr = el("tr");
      tr.appendChild(el("td", null, a));
      tr.appendChild(el("td", null, b));
      tr.appendChild(el("td", "num bad", c));
      tb.appendChild(tr);
    });
    table.appendChild(tb);
    $("#dpiCalloutA").textContent = (d.callouts || {}).ceiling_ru || "";
    $("#dpiCalloutB").textContent = (d.callouts || {}).horiz_ru || "";
    $("#dpiEpsonImg").src = d.epson_v15_4_overview_jpg || "";
    $("#dpiWinImg").src = d.win240_vs_jshred_jpg || "";
    const dm = $("#dojMirrorsTable");
    dm.innerHTML = "";
    const dmTb = el("tbody");
    (d.doj_mirrors || []).forEach((m) => {
      const tr = el("tr");
      tr.appendChild(el("td", null, m.label));
      const tdU = el("td");
      const a = el("a", null, m.url);
      a.href = m.url; a.target = "_blank"; a.rel = "noopener noreferrer";
      tdU.appendChild(a);
      tr.appendChild(tdU);
      tr.appendChild(el("td", null, m.size));
      tr.appendChild(el("td", null, m.date));
      tr.appendChild(el("td", null, m.parity));
      dmTb.appendChild(tr);
    });
    const dmTh = el("thead");
    const dmHtr = el("tr");
    ["Mirror", "URL", "Size", "Date", "Status / parity"].forEach((t) => dmHtr.appendChild(el("th", null, t)));
    dmTh.appendChild(dmHtr);
    dm.appendChild(dmTh);
    dm.appendChild(dmTb);
    $("#dojMirrorsVerdict").textContent = d.doj_mirrors_verdict_ru || "";
    const rt = d.raster_300ppi_test;
    if (rt) {
      $("#dpiAbPsnr").textContent = rt.rect_aligned_psnr_db || "";
      $("#dpiAbTooth").textContent = rt.tooth_std_96eq || "";
      $("#dpiAbMargin").textContent = rt.lr_margin || "";
      $("#dpiAbOcr").textContent = rt.ocr_tokens || "";
      $("#dpiAbVerdict").textContent = rt.verdict_ru || "";
    }
  }

  /* --- v15 full-res modal --- */
  function initV15Modal() {
    $("#v15mFlip").addEventListener("click", () => {
      v15m.back = !v15m.back;
      renderV15Modal();
    });
    $$("[data-v15m-close]").forEach((n) => n.addEventListener("click", closeV15Modal));
    document.addEventListener("keydown", (e) => {
      if ($("#v15Modal").hidden) return;
      if (e.key === "Escape") closeV15Modal();
      else if (e.key === " " || e.key.toLowerCase() === "f") { v15m.back = !v15m.back; renderV15Modal(); e.preventDefault(); }
    });
  }

  function openV15Modal(list, idx, back) {
    v15m.list = list; v15m.idx = idx; v15m.back = Boolean(back);
    $("#v15Modal").hidden = false;
    document.body.style.overflow = "hidden";
    renderV15Modal();
  }

  function closeV15Modal() {
    $("#v15Modal").hidden = true;
    document.body.style.overflow = "";
  }

  function renderV15Modal() {
    const s = v15m.list[v15m.idx];
    if (!s) return;
    $("#v15mImg").src = v15m.back ? (s.back_jpg || s.front_jpg || "") : (s.front_jpg || "");
    $("#v15mTitle").textContent = (s.title_ru || s.key || "") + " · " + (v15m.back ? "BACK" : "FRONT");
    const full = v15m.back ? s.back_full : s.front_full;
    const a = $("#v15mFull");
    if (full) { a.href = full; a.hidden = false; } else { a.hidden = true; }
  }

  /* ---------------- gallery ---------------- */
  function initGallery() {
    const t = state.data.triage_stats || {};
    const cc = t.category_counts || {};

    // Quick chips
    const chips = $("#chips");
    QUICK_CHIPS.forEach((c) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "chip"; b.textContent = c;
      b.addEventListener("click", () => {
        $("#ocrSearch").value = c;
        state.q = c;
        $("#clearSearch").hidden = false;
        applyFilters();
      });
      chips.appendChild(b);
    });

    // Category pills
    const pills = $("#catPills");
    const cats = [["all", "All", state.sheets.length]].concat(
      Object.keys(CAT_LABELS).map((k) => [k, CAT_LABELS[k], cc[k] || 0])
    );
    cats.forEach(([key, label, n]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "pill" + (key === "all" ? " is-active" : "");
      b.dataset.cat = key;
      b.textContent = label + " " + fmt(n);
      b.addEventListener("click", () => {
        state.cat = key;
        $$("#catPills .pill").forEach((x) => x.classList.toggle("is-active", x === b));
        applyFilters();
      });
      pills.appendChild(b);
    });

    // Tier segment counts
    const qtc = t.quality_tier_counts || {};
    const cA = qtc.A_sheet || 0, cB = qtc.B_partial || 0;
    $("#segAN").textContent = cA;
    $("#segBN").textContent = cB;
    $("#segABN").textContent = cA + cB;
    $("#segCN").textContent = qtc.C_fragment || 0;
    $("#segFN").textContent = state.sheets.filter((s) => s.is_flagship).length;
    $$("#tierSeg .seg-btn").forEach((b) => b.addEventListener("click", () => {
      setTier(b.getAttribute("data-tier"));
    }));

    // Boolean pills
    const boolRow = $("#boolPills");
    BOOL_DEFS.forEach((d) => {
      const n = state.sheets.filter((s) => boolMatch(s, d.key)).length;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "pill bool";
      b.dataset.bool = d.key;
      b.textContent = d.label + " (" + n + ")";
      b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", () => {
        state.bools[d.key] = !state.bools[d.key];
        b.classList.toggle("is-on", state.bools[d.key]);
        b.setAttribute("aria-pressed", state.bools[d.key] ? "true" : "false");
        applyFilters();
      });
      boolRow.appendChild(b);
    });

    // Search
    const input = $("#ocrSearch");
    input.addEventListener("input", () => {
      state.q = input.value.trim();
      $("#clearSearch").hidden = !input.value;
      applyFilters();
    });
    $("#clearSearch").addEventListener("click", () => {
      input.value = ""; state.q = "";
      $("#clearSearch").hidden = true;
      applyFilters(); input.focus();
    });

    // Sort / preview / reset
    $("#sortSel").addEventListener("change", (e) => { state.sort = e.target.value; applyFilters(); });
    $$("[data-preview]").forEach((b) => b.addEventListener("click", () => {
      state.preview = b.getAttribute("data-preview");
      segActive("[data-preview]", b);
      renderGrid();
    }));
    $("#resetFilters").addEventListener("click", resetFilters);
    $("#emptyReset").addEventListener("click", resetFilters);
  }

  function setTier(tier) {
    state.tier = tier;
    $$("#tierSeg .seg-btn").forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-tier") === tier));
    applyFilters();
  }

  function resetFilters() {
    state.q = ""; state.cat = "all"; state.tier = "all"; state.sort = "id";
    state.bools = { redaction: false, duplex: false, rotate: false };
    $("#ocrSearch").value = ""; $("#clearSearch").hidden = true;
    $("#sortSel").value = "id";
    $$("#catPills .pill").forEach((x) => x.classList.toggle("is-active", x.dataset.cat === "all"));
    $$("#tierSeg .seg-btn").forEach((x) => x.classList.toggle("is-active", x.getAttribute("data-tier") === "all"));
    $$("#boolPills .pill.bool").forEach((x) => { x.classList.remove("is-on"); x.setAttribute("aria-pressed", "false"); });
    applyFilters();
  }

  function boolMatch(s, key) {
    if (key === "redaction") return Boolean(s.has_redaction);
    if (key === "duplex") return Boolean(s.is_duplex);
    if (key === "rotate") return (s.applied_rotate_deg || 0) > 0;
    return false;
  }

  function applyFilters() {
    const q = state.q.toLowerCase();
    let list = state.sheets.filter((s) => {
      if (state.cat !== "all" && s.category !== state.cat) return false;
      if (state.tier === "flag") { if (!s.is_flagship) return false; }
      else if (state.tier === "AB") { if (!["A_sheet", "B_partial"].includes(s.quality_tier)) return false; }
      else if (state.tier !== "all" && s.quality_tier !== TIER_FULL[state.tier]) return false;
      for (const k of Object.keys(state.bools)) {
        if (state.bools[k] && !boolMatch(s, k)) return false;
      }
      if (q) {
        const hay = [s.sheet_id, s.title, s.title_ru, s.front_text, s.back_text, s.category]
          .map((x) => (x || "") + "").join("\n").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const byId = (a, b) => {
      const fa = a.is_flagship ? 0 : 1, fb = b.is_flagship ? 0 : 1;
      if (fa !== fb) return fa - fb;
      return String(a.sheet_id).localeCompare(String(b.sheet_id), "en");
    };
    if (state.sort === "strips") list.sort((a, b) => (b.n_strips || 0) - (a.n_strips || 0) || byId(a, b));
    else if (state.sort === "readability") list.sort((a, b) => (b.readability || 0) - (a.readability || 0) || byId(a, b));
    else if (state.sort === "duplex") list.sort((a, b) => (b.pct_has_back || 0) - (a.pct_has_back || 0) || byId(a, b));
    else if (state.sort === "edge") list.sort((a, b) => (b.mean_edge_score || 0) - (a.mean_edge_score || 0) || byId(a, b));
    else list.sort(byId);

    state.filtered = list;
    $("#liveStatus").textContent = "Showing " + fmt(list.length) + " of " + fmt(state.sheets.length) + " sheets";
    $("#emptyState").hidden = list.length > 0;
    renderGrid();
  }

  function highlightFragment(text, q) {
    const frag = document.createDocumentFragment();
    if (!q) { frag.appendChild(document.createTextNode(text)); return frag; }
    const low = text.toLowerCase();
    let i = 0, idx = low.indexOf(q);
    while (idx !== -1) {
      if (idx > i) frag.appendChild(document.createTextNode(text.slice(i, idx)));
      const m = document.createElement("mark");
      m.textContent = text.slice(idx, idx + q.length);
      frag.appendChild(m);
      i = idx + q.length;
      idx = low.indexOf(q, i);
    }
    frag.appendChild(document.createTextNode(text.slice(i)));
    return frag;
  }

  function ocrSnippet(s) {
    const q = state.q.toLowerCase();
    const text = (s.front_text && s.front_text.length ? s.front_text : s.back_text) || s.summary_ru || "";
    const flat = String(text).replace(/\s+/g, " ").trim();
    if (!flat) return null;
    const idx = q ? flat.toLowerCase().indexOf(q) : -1;
    if (idx === -1) return flat.slice(0, 120);
    const start = Math.max(0, idx - 40);
    return (start > 0 ? "…" : "") + flat.slice(start, start + 120);
  }

  function renderGrid() {
    const grid = $("#grid");
    grid.innerHTML = "";
    const frag = document.createDocumentFragment();
    state.filtered.forEach((s) => frag.appendChild(buildCard(s)));
    grid.appendChild(frag);
  }

  function buildCard(s) {
    const card = document.createElement("article");
    card.className = "card";

    // header
    const head = document.createElement("div");
    head.className = "card-head";
    const id = document.createElement("span");
    id.className = "card-id"; id.textContent = s.sheet_id; head.appendChild(id);
    const tier = document.createElement("span");
    tier.className = "tier-badge t-" + tierKey(s.quality_tier);
    tier.textContent = tierShort(s.quality_tier); head.appendChild(tier);
    const strips = document.createElement("span");
    strips.className = "mini-stat"; strips.textContent = fmt(s.n_strips) + " strips"; head.appendChild(strips);
    const dup = document.createElement("span");
    dup.className = "mini-stat"; dup.textContent = Math.round(s.pct_has_back || 0) + "% B"; head.appendChild(dup);
    if (s.has_redaction) {
      const st = document.createElement("span");
      st.className = "stamp"; st.textContent = "REDACTED"; head.appendChild(st);
    }
    if ((s.applied_rotate_deg || 0) > 0) {
      const rb = document.createElement("span");
      rb.className = "rot-badge"; rb.textContent = "↻" + s.applied_rotate_deg + "°"; head.appendChild(rb);
    }
    card.appendChild(head);

    // media
    const media = document.createElement("div");
    media.className = "card-media";
    if (state.preview === "flip") {
      const flip = document.createElement("div");
      flip.className = "mini-flip";
      flip.innerHTML =
        '<div class="mini-flip-inner">' +
        '<div class="mf-face mf-front"></div><div class="mf-face mf-back"></div></div>';
      frontImg(flip.querySelector(".mf-front"), s.front || s.thumb, "Front " + s.sheet_id);
      frontImg(flip.querySelector(".mf-back"), s.back || s.front || s.thumb, "Back " + s.sheet_id);
      flip.addEventListener("click", () => flip.classList.toggle("is-flipped"));
      media.appendChild(flip);
    } else {
      frontImg(media, s.thumb || s.front, s.title_ru || s.sheet_id);
    }
    card.appendChild(media);

    // body
    const body = document.createElement("div");
    body.className = "card-body";
    const h = document.createElement("h3");
    h.className = "card-title";
    h.textContent = s.title_ru || s.title || s.sheet_id;
    body.appendChild(h);
    const sum = document.createElement("p");
    sum.className = "card-sum";
    sum.textContent = s.summary_ru || "";
    body.appendChild(sum);
    const snip = ocrSnippet(s);
    if (snip) {
      const o = document.createElement("p");
      o.className = "card-ocr";
      const q = state.q.toLowerCase();
      const idx = q ? snip.toLowerCase().indexOf(q) : -1;
      if (idx !== -1 && q) {
        o.appendChild(highlightFragment(snip.slice(0, idx), q));
        const m = document.createElement("mark"); m.textContent = snip.slice(idx, idx + q.length);
        o.appendChild(m);
        o.appendChild(highlightFragment(snip.slice(idx + q.length), q));
      } else {
        o.textContent = snip;
      }
      body.appendChild(o);
    }
    card.appendChild(body);

    // footer
    const foot = document.createElement("div");
    foot.className = "card-foot";
    const bFlip = document.createElement("button");
    bFlip.type = "button"; bFlip.className = "btn btn-ink";
    bFlip.textContent = "3D Flip · Front ↔ Back";
    bFlip.addEventListener("click", () => openLightbox(s.sheet_id, false));
    foot.appendChild(bFlip);
    const bBack = document.createElement("button");
    bBack.type = "button"; bBack.className = "btn btn-ghost";
    bBack.textContent = "Back";
    bBack.addEventListener("click", () => openLightbox(s.sheet_id, true));
    foot.appendChild(bBack);
    card.appendChild(foot);
    return card;
  }

  function frontImg(container, src, alt) {
    const img = document.createElement("img");
    img.alt = alt || "";
    img.loading = "lazy";
    img.decoding = "async";
    img.draggable = false;
    img.src = src || "";
    container.appendChild(img);
  }

  /* ---------------- audit ---------------- */
  function initAudit() {
    const t = state.data.triage_stats || {};
    const gt = (state.data.post_hoc_audit || {}).gt_panels || {};
    const grid = $("#auditGrid");
    Object.keys(gt).sort((a, b) => Number(a) - Number(b)).forEach((k) => {
      const cell = document.createElement("div");
      cell.className = "audit-cell";
      const lab = document.createElement("div");
      lab.className = "lab"; lab.textContent = "GT panel #" + k;
      const val = document.createElement("div");
      val.className = "val";
      const info = gt[k];
      if (info && typeof info === "object") {
        val.textContent = info.page_precision_pct != null ? Number(info.page_precision_pct).toFixed(1) + "%" : "-";
        const sub = document.createElement("div");
        sub.className = "sub";
        sub.textContent = `${info.gt_pages_hit || "-"} GT pages · ${info.gt_page_hits_strips ?? "-"}/${info.blind_sheet_strips ?? "-"} strips (${info.best_blind_sheet || "-"})`;
        cell.appendChild(lab); cell.appendChild(val); cell.appendChild(sub);
      } else {
        val.textContent = typeof info === "number" ? fmt(info) : String(info ?? "-");
        cell.appendChild(lab); cell.appendChild(val);
      }
      grid.appendChild(cell);
    });
    $("#auditErrors").textContent = fmt(t.errors || 0);
    $("#auditRot").textContent = fmt(t.rotated_count || 0);
    $("#auditRed").textContent = fmt(t.redaction_count || 0);
    $("#auditTotal").textContent = fmt(t.total_triaged || 0);
  }

  /* ---------------- lightbox ---------------- */
  function initLightbox() {
    $("#lbFlip").addEventListener("click", toggleFlip);
    $("#lbClose").addEventListener("click", closeLightbox);
    $("#lbBackdrop").addEventListener("click", closeLightbox);
    $("#lbPrev").addEventListener("click", () => stepLb(-1));
    $("#lbNext").addEventListener("click", () => stepLb(1));

    $$("[data-lbmode]").forEach((b) => b.addEventListener("click", () => {
      state.lb.mode = b.getAttribute("data-lbmode");
      segActive("[data-lbmode]", b);
      renderLbStage();
    }));
    $$("[data-lbzoom]").forEach((b) => b.addEventListener("click", () => {
      const z = parseFloat(b.getAttribute("data-lbzoom"));
      state.lb.zoom = z > 0 ? z : 1;
      state.lb.panX = 0; state.lb.panY = 0;
      segActive("[data-lbzoom]", b);
      applyLbZoom();
    }));

    // drag-to-pan when zoomed
    const pan = $("#lbPan");
    let panning = false, px = 0, py = 0;
    pan.addEventListener("pointerdown", (e) => {
      if (state.lb.zoom <= 1 || state.lb.mode !== "flip") return;
      panning = true; px = e.clientX; py = e.clientY;
      pan.classList.add("panning");
      pan.setPointerCapture(e.pointerId);
    });
    pan.addEventListener("pointermove", (e) => {
      if (!panning) return;
      state.lb.panX += e.clientX - px;
      state.lb.panY += e.clientY - py;
      px = e.clientX; py = e.clientY;
      applyLbZoom();
    });
    pan.addEventListener("pointerup", () => { panning = false; pan.classList.remove("panning"); });

    document.addEventListener("keydown", (e) => {
      if ($("#lightbox").hidden) return;
      const inField = /INPUT|TEXTAREA|SELECT/.test(document.activeElement && document.activeElement.tagName);
      if (e.key === "Escape") { closeLightbox(); return; }
      if (inField) return;
      if (e.key === " " || e.key.toLowerCase() === "f") { toggleFlip(); e.preventDefault(); }
      else if (e.key === "ArrowLeft") stepLb(-1);
      else if (e.key === "ArrowRight") stepLb(1);
    });
  }

  function openLightbox(sheetId, startFlipped) {
    const list = state.filtered.length ? state.filtered : state.sheets;
    state.lb.list = list;
    let idx = list.findIndex((s) => String(s.sheet_id) === String(sheetId));
    if (idx === -1) idx = 0;
    state.lb.idx = idx;
    state.lb.flipped = Boolean(startFlipped);
    state.lb.mode = "flip";
    state.lb.zoom = 1;
    state.lb.panX = 0; state.lb.panY = 0;
    $$("[data-lbmode]").forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-lbmode") === "flip"));
    $$("[data-lbzoom]").forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-lbzoom") === "1"));
    $("#lightbox").hidden = false;
    document.body.style.overflow = "hidden";
    renderLb();
  }

  function closeLightbox() {
    $("#lightbox").hidden = true;
    document.body.style.overflow = "";
  }

  function stepLb(d) {
    const n = state.lb.list.length;
    if (!n) return;
    state.lb.idx = (state.lb.idx + d + n) % n;
    state.lb.flipped = false;
    state.lb.panX = 0; state.lb.panY = 0;
    renderLb();
  }

  function toggleFlip() {
    state.lb.flipped = !state.lb.flipped;
    renderLbStage();
  }

  function applyLbZoom() {
    const z = state.lb.zoom;
    $("#lbStage").style.setProperty("--lbz", z);
    $("#lbPan").style.transform = "translate(" + state.lb.panX + "px," + state.lb.panY + "px)";
    $("#lbPan").classList.toggle("zoomed", z > 1);
  }

  function renderLb() {
    const s = state.lb.list[state.lb.idx];
    if (!s) return;
    $("#lbFront").src = s.front || s.thumb || "";
    $("#lbBack").src = s.back || s.front || s.thumb || "";
    $("#lbBothFront").src = s.front || s.thumb || "";
    $("#lbBothBack").src = s.back || s.front || s.thumb || "";
    $("#lbCount").textContent = "#" + (state.lb.idx + 1) + " of " + state.lb.list.length;
    renderLbStage();
    applyLbZoom();
    renderDossier(s);
  }

  function renderLbStage() {
    const both = state.lb.mode === "both";
    $("#lbBoth").hidden = !both;
    $("#lbPan").hidden = both;
    $("#flipInner").classList.toggle("is-flipped", state.lb.flipped);
    const pill = $("#lbFacePill");
    pill.textContent = state.lb.flipped ? "Back (BACK)" : "Front (FRONT)";
    pill.classList.toggle("is-back", state.lb.flipped);
  }

  function renderDossier(s) {
    const d = $("#lbDossier");
    d.innerHTML = "";
    const el = (tag, cls, text) => {
      const n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text !== undefined) n.textContent = text;
      return n;
    };

    const titleRow = el("div", "doss-row");
    titleRow.appendChild(el("span", "card-id", s.sheet_id));
    const tb = el("span", "tier-badge t-" + tierKey(s.quality_tier), tierShort(s.quality_tier));
    titleRow.appendChild(tb);
    if ((s.applied_rotate_deg || 0) > 0) titleRow.appendChild(el("span", "rot-badge", "↻" + s.applied_rotate_deg + "°"));
    d.appendChild(titleRow);
    d.appendChild(el("h3", "doss-title", s.title_ru || s.title || ""));

    if (s.has_redaction) d.appendChild(el("div", "red-banner", "⚠ FBI redaction: part of the document is blacked out"));

    const meta = el("div", "doss-row");
    meta.appendChild(el("span", "doss-lab", "Readability"));
    const dots = el("span", "dots");
    for (let i = 1; i <= 5; i++) {
      const dot = el("span", "dot" + ((s.readability || 0) >= i ? " on" : ""));
      dots.appendChild(dot);
    }
    meta.appendChild(dots);
    meta.appendChild(el("span", "doss-lab", CAT_LABELS[s.category] || s.category || ""));
    d.appendChild(meta);

    // geometry
    const geo = el("div");
    const pairs = [
      ["Strips", fmt(s.n_strips)], ["Dimensions", fmt(s.bbox_w) + "×" + fmt(s.bbox_h)],
      ["L→R links", fmt(s.n_lr)], ["T→B links", fmt(s.n_tb)],
      ["Corners", fmt(s.n_corners)], ["Seam score", s.mean_edge_score !== undefined ? Number(s.mean_edge_score).toFixed(3) : "-"],
      ["Has back %", Math.round(s.pct_has_back || 0) + "%"],
    ];
    pairs.forEach(([lab, val]) => {
      const r = el("div", "doss-row");
      r.appendChild(el("span", "doss-lab", lab + ": "));
      r.appendChild(el("span", "mono", val));
      geo.appendChild(r);
    });
    d.appendChild(geo);

    // pose bars
    const ph = s.pose_hist || {};
    const poseKeys = Object.keys(ph);
    if (poseKeys.length) {
      const wrap = el("div", "pose-bars");
      const max = Math.max.apply(null, poseKeys.map((k) => ph[k] || 0).concat([1]));
      poseKeys.forEach((k) => {
        const label = POSE_LABELS[k] || k;
        const bar = el("div", "pose-bar");
        bar.appendChild(el("span", null, label));
        const track = el("span", "track");
        const fill = el("span", "fill" + (/^F/.test(k) ? " front" : ""));
        fill.style.width = Math.round(100 * (ph[k] || 0) / max) + "%";
        track.appendChild(fill);
        bar.appendChild(track);
        bar.appendChild(el("span", null, fmt(ph[k])));
        wrap.appendChild(bar);
      });
      d.appendChild(wrap);
    }

    // OCR blocks
    [["FRONT", s.front_text], ["BACK", s.back_text]].forEach(([lab, txt]) => {
      const blk = el("div", "ocr-block");
      const h4 = el("h4", null, lab);
      const cp = document.createElement("button");
      cp.type = "button"; cp.className = "btn btn-ghost"; cp.textContent = "Copy OCR";
      cp.addEventListener("click", () => {
        const v = txt || "";
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v);
        else {
          const ta = document.createElement("textarea");
          ta.value = v; document.body.appendChild(ta); ta.select();
          try { document.execCommand("copy"); } catch (_) { /* noop */ }
          ta.remove();
        }
      });
      h4.appendChild(cp);
      blk.appendChild(h4);
      blk.appendChild(el("pre", null, txt && String(txt).trim() ? String(txt) : "no extracted text"));
      d.appendChild(blk);
    });

    if (s.summary_ru) d.appendChild(el("p", "card-sum", s.summary_ru));
    if (Array.isArray(s.sample_strip_ids) && s.sample_strip_ids.length) {
      d.appendChild(el("p", "mini-stat", "Strips: " + s.sample_strip_ids.join(", ")));
    }

    const links = el("div", "doss-links");
    if (s.front) {
      const a = document.createElement("a");
      a.href = s.front; a.target = "_blank"; a.rel = "noopener";
      a.textContent = "Open full-res Front ↗";
      links.appendChild(a); links.appendChild(document.createTextNode(" · "));
    }
    if (s.back) {
      const a = document.createElement("a");
      a.href = s.back; a.target = "_blank"; a.rel = "noopener";
      a.textContent = "Open full-res Back ↗";
      links.appendChild(a);
    }
    d.appendChild(links);
  }
})();