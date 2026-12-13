/* PHY 0533 study book: two-page spread view and full screen (desktop).
   The spread view is on whenever the contents panel is hidden on a wide screen.
   Needs app.js loaded first (it provides window.BookApi). */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const book = $("#book"), body = document.body, tools = $(".tools"), bar = $(".toolbar");
  if (!book || !tools || !bar) return;

  const wide = matchMedia("(min-width: 64rem) and (min-height: 32rem)");
  const store = {
    get(k, f) { try { const v = localStorage.getItem("phy0533." + k); return v === null ? f : JSON.parse(v); } catch (e) { return f; } },
    set(k, v) { try { localStorage.setItem("phy0533." + k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };
  const api = () => window.BookApi || {};

  let pref = store.get("spread", true);
  let on = false, step = 0, idx = 0, spreads = 1, cols = 2, anchor = null;

  /* ---------- controls ---------- */
  const button = (id, text, title) => {
    const b = document.createElement("button");
    b.type = "button"; b.id = id; b.textContent = text; b.title = title;
    return b;
  };
  const btnSpread = button("btn-spread", "Two pages", "Two-page view (needs the contents panel hidden)");
  const btnFull = button("btn-full", "Full screen", "Full screen (F)");
  const print = $("#btn-print");
  tools.insertBefore(btnSpread, print || null);
  tools.insertBefore(btnFull, print || null);
  if (!document.fullscreenEnabled) btnFull.hidden = true;

  const prev = button("pg-prev", "‹", "Previous pages (←)");
  const next = button("pg-next", "›", "Next pages (→)");
  const label = document.createElement("div");
  label.id = "pg-text"; label.setAttribute("aria-live", "polite");
  body.append(prev, next, label);

  /* ---------- measuring and laying out the pages ---------- */
  const gap = () => parseFloat(getComputedStyle(book).columnGap) || 0;
  const colW = () => (book.clientWidth - gap()) / 2;
  const fragment = el => Array.from(el.getClientRects()).find(r => r.width || r.height);

  function indexOfEl(el) {
    const r = el && fragment(el);
    if (!r) return null;
    const x = r.left - book.getBoundingClientRect().left + book.scrollLeft;
    return Math.max(0, Math.floor((x + 2) / step));
  }

  // The first block that begins on the spread being shown.
  function leadEl() {
    const b = book.getBoundingClientRect();
    const list = (api().chunks && api().chunks()) || [];
    return list.find(c => Array.from(c.getClientRects()).some(r =>
      r.left >= b.left - 2 && r.left < b.right - 2 && r.bottom > b.top && r.top < b.bottom)) || null;
  }

  function layout() {
    $$(".spread-pad", book).forEach(p => p.remove());
    book.scrollLeft = 0;
    step = book.clientWidth + gap();
    const colIndex = el => { const r = fragment(el); return r ? Math.round((r.left - book.getBoundingClientRect().left) / (colW() + gap())) : 0; };
    const pad = () => { const d = document.createElement("div"); d.className = "spread-pad"; d.setAttribute("aria-hidden", "true"); return d; };
    // Start each chapter on a left-hand page, as a printed book does.
    $$(".chapter:not(:empty)", book).forEach(ch => { if (colIndex(ch) % 2 === 1) ch.before(pad()); });
    let n = Math.ceil((book.scrollWidth + gap() - 2) / (colW() + gap()));
    if (n % 2 === 1) { book.append(pad()); n += 1; }
    cols = Math.max(2, n);
    spreads = cols / 2;
  }

  // Shrink equations that are too wide for a column (same rule as app.js, batched to avoid slow reflows).
  function fitAll() {
    const boxes = $$(".katex-display", book);
    const maths = boxes.map(b => $(".katex", b));
    maths.forEach(m => { if (m) m.style.fontSize = ""; });
    const scales = boxes.map(b => b.clientWidth / (b.scrollWidth || 1));
    maths.forEach((m, i) => { if (m && scales[i] < 1) m.style.fontSize = Math.max(0.72, scales[i] * 0.98).toFixed(3) + "em"; });
  }

  function setSpread(i) {
    idx = Math.max(0, Math.min(spreads - 1, Math.round(i)));
    book.scrollLeft = idx * step;
    const a = idx * 2 + 1, z = Math.min(cols, a + 1);
    label.textContent = "Pages " + a + "–" + z + " of " + cols;
    prev.disabled = idx === 0;
    next.disabled = idx >= spreads - 1;
    anchor = leadEl() || anchor;
  }
  const turn = d => setSpread(idx + d);

  function relayout(keep) {
    if (!on) return;
    layout();
    const i = indexOfEl(keep || anchor);
    setSpread(i === null ? idx : i);
  }

  /* ---------- entering and leaving ---------- */
  function scrollAnchor() {
    const list = (api().chunks && api().chunks()) || [];
    return list.find(c => { const r = c.getBoundingClientRect(); return r.height > 0 && r.bottom > bar.offsetHeight + 30; }) || null;
  }

  function enter() {
    if (on) return;
    const a = scrollY > 80 ? scrollAnchor() : null;   // at the very top, start on the title page
    if (api().renderAll) api().renderAll();
    on = true;
    body.classList.add("spread");
    body.classList.remove("bar-hidden");
    layout(); fitAll(); layout();
    const i = indexOfEl(a);
    setSpread(i === null ? 0 : i);
    // Browsers load web fonts lazily, as text first appears. Load them all now, then lay the pages out
    // once more, so the page breaks do not move while you read.
    fontsLoaded().then(() => { if (on) reflow(anchor); });
  }

  function fontsLoaded() {
    if (!document.fonts) return Promise.resolve();
    return Promise.all(Array.from(document.fonts).map(f => (f.status === "unloaded" ? f.load() : f.loaded).catch(() => {})));
  }

  function reflow(keep) {
    if (!on) return;
    layout(); fitAll(); layout();
    const i = indexOfEl(keep || anchor);
    setSpread(i === null ? idx : i);
  }

  function exit() {
    if (!on) return;
    const a = anchor;
    on = false;
    body.classList.remove("spread", "show-bar");
    $$(".spread-pad", book).forEach(p => p.remove());
    book.scrollLeft = 0;
    fitAll();
    if (a && api().goTo) api().goTo(a);
  }

  function update() {
    const want = pref && wide.matches && body.classList.contains("toc-closed");
    want ? enter() : exit();
    btnSpread.setAttribute("aria-pressed", String(pref));
  }

  /* ---------- events ---------- */
  btnSpread.addEventListener("click", () => { pref = !pref; store.set("spread", pref); update(); });
  prev.addEventListener("click", () => turn(-1));
  next.addEventListener("click", () => turn(1));
  btnFull.addEventListener("click", toggleFull);

  function toggleFull() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
  }
  document.addEventListener("fullscreenchange", () => {
    const full = !!document.fullscreenElement;
    body.classList.toggle("is-fullscreen", full);
    btnFull.textContent = full ? "Exit full screen" : "Full screen";
  });
  document.addEventListener("mousemove", e => {
    if (document.fullscreenElement) body.classList.toggle("show-bar", e.clientY < 56);
  }, { passive: true });

  document.addEventListener("keydown", e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest("input, textarea, select")) return;
    if ((e.key === "f" || e.key === "F") && document.fullscreenEnabled) { e.preventDefault(); toggleFull(); return; }
    if (!on) return;
    const onControl = e.target.closest("button, a, summary");
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); turn(1); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); turn(-1); }
    else if (e.key === "Home") { e.preventDefault(); setSpread(0); }
    else if (e.key === "End") { e.preventDefault(); setSpread(spreads - 1); }
    else if (e.key === " " && !onControl) { e.preventDefault(); turn(e.shiftKey ? -1 : 1); }
  });

  let lastWheel = 0;
  book.addEventListener("wheel", e => {
    if (!on || e.ctrlKey) return;
    e.preventDefault();
    const now = performance.now();
    const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(d) < 12 || now - lastWheel < 450) return;
    lastWheel = now;
    turn(d > 0 ? 1 : -1);
  }, { passive: false });

  // If focus or a drag nudges the hidden scroll position, snap back to a whole spread.
  let snapTimer = 0;
  book.addEventListener("scroll", () => {
    if (!on) return;
    cancelAnimationFrame(snapTimer);
    snapTimer = requestAnimationFrame(() => {
      const i = Math.round(book.scrollLeft / step);
      if (Math.abs(book.scrollLeft - i * step) > 3 || i !== idx) setSpread(i);
    });
  }, { passive: true });

  // Opening an example, answering a quiz, expand / collapse all: re-flow and keep the reader's place.
  let timer = 0, holdAnchor = null, pendingKeep = null;
  function schedule(keep) {
    if (!on) return;
    if (!pendingKeep) pendingKeep = holdAnchor || keep || anchor;
    clearTimeout(timer);
    timer = setTimeout(() => { const k = pendingKeep; pendingKeep = null; holdAnchor = null; reflow(k); }, 40);
  }
  book.addEventListener("toggle", e => schedule($("summary", e.target) || e.target), true);
  book.addEventListener("click", e => { const q = e.target.closest(".quiz"); if (q) schedule(q); });
  document.addEventListener("click", e => {
    if (on && e.target.closest("#btn-expand, #btn-collapse, [data-expand], [data-collapse]")) holdAnchor = anchor;
  }, true);

  // Window or full-screen size changes.
  if (window.ResizeObserver) {
    let t = 0;
    new ResizeObserver(() => {
      if (!on) return;
      clearTimeout(t);
      t = setTimeout(() => reflow(anchor), 120);
    }).observe(book);
  }
  wide.addEventListener("change", update);
  new MutationObserver(update).observe(body, { attributes: true, attributeFilter: ["class"] });

  // The printed page is a normal one: leave the spread view for printing.
  let wasOn = false;
  addEventListener("beforeprint", () => { if (on) { wasOn = true; exit(); } });
  addEventListener("afterprint", () => { if (wasOn) { wasOn = false; update(); } });

  window.BookSpread = {
    active: () => on,
    goTo(target) {
      const d = target.closest && target.closest("details");
      if (d && !d.open) { d.open = true; layout(); }
      const i = indexOfEl(target);
      if (i !== null) setSpread(i);
    }
  };

  update();
})();
