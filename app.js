/* PHY 0533 1203D — book engine. Plain script: no modules, no fetch, runs from file://.

   CHAPTER FILE CONTRACT (chapters/chN.js)
     window.BOOK_CHAPTERS.chN = { html: String.raw`…` };
   Inside the HTML:
     header.chapter-open; div.objectives; div.blueprint
     section.book-section#sec-N-M > h2, …
     div.env.(definition|theorem|law|derivation|proof) > p.env-head
     details.env.example > summary           details.problem > summary + div.solution
     div.quiz[data-title] > div.q[data-answer="0-based"] > p, ol.choices > li, div.why
     div[data-sim="projectile|resonance|fourier|carnot|blackbody"]
     div.trap, aside.sidenote, span.ext-badge, div.takeaways, div.formula-sheet
   Math: $…$ and $$…$$. Write \lt and \gt (not < >) inside math.
   String.raw text must not contain a backtick or a dollar sign followed by "{". */
(function () {
  "use strict";

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const el = (tag, attrs = {}, ...kids) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else node.setAttribute(k, v);
    }
    node.append(...kids);
    return node;
  };
  // Storage can be blocked (private windows), so every access is guarded.
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem("phy0533." + key); return v === null ? fallback : JSON.parse(v); }
      catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem("phy0533." + key, JSON.stringify(value)); } catch (e) { /* ignore */ }
    }
  };

  const book = $("#book");
  const redraws = [];
  const redrawAll = () => redraws.forEach(fn => fn());

  /* ---------- 1. Inject chapters and typeset ---------- */
  function injectChapters() {
    const missing = [];
    $$(".chapter", book).forEach(box => {
      const ch = window.BOOK_CHAPTERS[box.dataset.ch];
      if (ch && ch.html) box.innerHTML = ch.html;
      else missing.push(box.dataset.ch);
    });
    $$("#toc a").forEach(a => {
      if (!document.getElementById(a.getAttribute("href").slice(1))) a.style.opacity = ".55";
    });
    if (missing.length) {
      book.append(el("p", { class: "notice", text: "Not yet generated: " + missing.map(m => "chapters/" + m + ".js").join(", ") + ". Add the file to that folder and reload." }));
    }
    $$("table", book).forEach(t => {
      if (t.closest(".table-wrap, .title-page")) return;
      const wrap = el("div", { class: "table-wrap" });
      t.replaceWith(wrap);
      wrap.append(t);
    });
  }

  // Equations are typeset a little at a time: whatever is near the screen first, the rest
  // in short background slices. Doing all of them at once freezes a phone for seconds.
  const pending = new Set();
  let chunks = [];
  let watcher = null;
  const later = fn => window.requestIdleCallback ? requestIdleCallback(fn, { timeout: 600 }) : setTimeout(fn, 50);

  function render(chunk) {
    if (!pending.delete(chunk)) return;
    if (watcher) watcher.unobserve(chunk);
    window.renderMathInElement(chunk, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "\\[", right: "\\]", display: true },
        { left: "$", right: "$", display: false },
        { left: "\\(", right: "\\)", display: false }
      ],
      throwOnError: false,
      strict: "ignore"
    });
    addCopyButtons(chunk);
  }
  const renderAll = () => pending.forEach(render);
  function renderSlice() {
    const began = performance.now();
    for (const chunk of pending) {
      render(chunk);
      if (performance.now() - began > 12) break;
    }
    if (pending.size) later(renderSlice);
  }

  function typeset() {
    if (!window.renderMathInElement) return;
    // Give equations that sit directly in a section a box of their own.
    $$(".chapter, .book-section", book).forEach(box => {
      Array.from(box.childNodes).forEach(node => {
        if (node.nodeType !== 3 || !node.data.includes("$")) return;
        const holder = el("div");
        node.replaceWith(holder);
        holder.append(node);
      });
    });
    chunks = $$(".chapter > :not(.book-section), .book-section > *", book);
    chunks.forEach(chunk => pending.add(chunk));
    if (window.IntersectionObserver) {
      watcher = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) render(e.target); }),
        { rootMargin: "1000px 0px" });
      chunks.forEach(chunk => watcher.observe(chunk));
    }
    later(renderSlice);
  }

  // Typeset the destination before jumping, so the page does not shift after arrival.
  function goTo(target, offset) {
    if (window.BookSpread && window.BookSpread.active()) return window.BookSpread.goTo(target);
    const at = chunks.findIndex(c => target === c || target.contains(c) || c.contains(target));
    if (at >= 0) chunks.slice(Math.max(0, at - 8), at + 20).forEach(render);
    target.scrollIntoView({ behavior: "instant", block: "start" });
    const want = offset !== undefined ? offset : parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    hold(target, want);
  }

  // Keep the destination still while the text around it is being typeset.
  // Any touch, wheel, click or key press hands control straight back to the reader.
  let holding = 0;
  ["wheel", "touchstart", "pointerdown", "keydown"].forEach(type => addEventListener(type, () => { holding++; }, { passive: true }));
  function hold(target, want) {
    const mine = ++holding;
    const began = performance.now();
    let settled = 0;
    const step = () => {
      if (mine !== holding) return;
      const off = target.getBoundingClientRect().top - want;
      if (Math.abs(off) > 1) scrollBy({ top: off, behavior: "instant" });
      settled = pending.size || Math.abs(off) > 1 ? 0 : settled + 1;
      if (settled < 30 && performance.now() - began < 15000) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // The browser's own scroll memory cannot cope with content typeset on demand,
  // so remember which block was at the top and return to it after a refresh.
  function keepPlace() {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    addEventListener("pagehide", () => {
      const at = chunks.findIndex(c => { const r = c.getBoundingClientRect(); return r.height > 0 && r.bottom > 100; });
      try { sessionStorage.setItem("phy0533.place", JSON.stringify(scrollY > 200 && at >= 0 ? { at, top: chunks[at].getBoundingClientRect().top } : null)); }
      catch (e) { /* ignore */ }
    });
  }
  function returnToPlace() {
    const nav = performance.getEntriesByType("navigation")[0];
    let place = null;
    try { place = JSON.parse(sessionStorage.getItem("phy0533.place")); } catch (e) { /* ignore */ }
    if (nav && nav.type !== "navigate" && place && chunks[place.at]) return goTo(chunks[place.at], place.top);
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) goTo(target);
  }

  // Shrink an equation that is slightly too wide for the screen instead of making it scroll.
  const fitter = window.IntersectionObserver && new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    fitter.unobserve(e.target);
    const box = $(".katex-display", e.target), math = box && $(".katex", box);
    if (!math) return;
    math.style.fontSize = "";
    const scale = box.clientWidth / box.scrollWidth;
    if (scale < 1) math.style.fontSize = Math.max(0.72, scale * 0.98).toFixed(3) + "em";
  }));

  /* ---------- 2. Copy LaTeX ---------- */
  function copyText(text) {
    const fallback = () => new Promise((ok, fail) => {
      const area = el("textarea");
      area.value = text;
      document.body.append(area);
      area.select();
      const done = document.execCommand("copy");
      area.remove();
      done ? ok() : fail();
    });
    return navigator.clipboard ? navigator.clipboard.writeText(text).catch(fallback) : fallback();
  }

  function addCopyButtons(scope) {
    $$(".katex-display", scope).forEach(display => {
      const source = $('annotation[encoding="application/x-tex"]', display);
      if (!source) return;
      const wrap = el("div", { class: "eq-wrap" });
      const button = el("button", { type: "button", class: "copy-tex", text: "Copy LaTeX" });
      button.addEventListener("click", () => {
        copyText(source.textContent.trim()).then(
          () => { button.textContent = "Copied"; },
          () => { button.textContent = "Copy failed"; }
        ).finally(() => setTimeout(() => { button.textContent = "Copy LaTeX"; }, 1400));
      });
      display.replaceWith(wrap);
      wrap.append(display, button);
      if (fitter) fitter.observe(wrap);
    });
  }

  /* ---------- 3. Reading progress ---------- */
  function setupProgress() {
    const links = $$("#toc a[data-track]");
    const saved = store.get("studied", {});
    const update = () => {
      links.forEach(a => a.classList.toggle("studied", !!saved[a.dataset.sec]));
      const done = links.filter(a => saved[a.dataset.sec]).length;
      const pct = Math.round(100 * done / links.length);
      $("#progress-bar").value = pct;
      $("#progress-text").textContent = done + "/" + links.length + " · " + pct + "%";
    };
    links.forEach(a => {
      const id = a.dataset.sec;
      const heading = $("#" + id + " > h2");
      if (!heading) return;
      const box = el("input", { type: "checkbox" });
      box.checked = !!saved[id];
      box.addEventListener("change", () => {
        saved[id] = box.checked;
        store.set("studied", saved);
        update();
      });
      heading.after(el("label", { class: "studied-toggle" }, box, "Mark as Studied"));
    });
    update();
  }

  /* ---------- 4. Quizzes ---------- */
  function setupQuizzes() {
    $$(".quiz", book).forEach((quiz, qi) => {
      const form = el("form");
      const questions = $$(".q", quiz).map((q, i) => {
        const prompt = $(":scope > p", q);
        const why = $(".why", q);
        const answer = Number(q.dataset.answer);
        const legend = el("legend");
        legend.append((i + 1) + ". ", ...prompt.childNodes);
        const set = el("fieldset", {}, legend);
        const labels = $$(".choices > li", q).map((li, j) => {
          const radio = el("input", { type: "radio", name: "quiz" + qi + "q" + i, value: j });
          const text = el("span");
          text.append(...li.childNodes);
          const label = el("label", {}, radio, text);
          set.append(label);
          return label;
        });
        const verdict = el("p", { class: "verdict", "aria-live": "polite" });
        set.append(verdict);
        if (why) { why.hidden = true; set.append(why); }
        form.append(set);
        return { labels, answer, verdict, why };
      });
      const score = el("output");
      const reset = el("button", { type: "reset", text: "Try again" });
      form.append(el("div", { class: "quiz-actions" }, el("button", { type: "submit", text: "Check answers" }), reset, score));
      const clear = () => {
        score.textContent = "";
        questions.forEach(q => {
          q.labels.forEach(l => l.classList.remove("right", "wrong"));
          q.verdict.textContent = "";
          if (q.why) q.why.hidden = true;
        });
      };
      form.addEventListener("reset", clear);
      form.addEventListener("submit", e => {
        e.preventDefault();
        clear();
        let right = 0;
        questions.forEach(q => {
          const picked = q.labels.findIndex(l => l.firstChild.checked);
          if (picked < 0) { q.verdict.textContent = "Not answered yet."; return; }
          const ok = picked === q.answer;
          if (ok) right++;
          q.labels[picked].classList.add(ok ? "right" : "wrong");
          q.verdict.textContent = ok ? "✓ Correct." : "✗ Not quite. Try another option.";
          if (ok && q.why) q.why.hidden = false;
        });
        score.textContent = "Score: " + right + " / " + questions.length;
      });
      quiz.replaceChildren(el("p", { class: "box-title", text: quiz.dataset.title || "Quick Quiz" }), form);
    });
  }

  /* ---------- 5. Search ---------- */
  function setupSearch() {
    const input = $("#search");
    const results = $("#search-results");
    let marks = [];
    let opened = [];
    let timer;

    function clear() {
      marks.forEach(m => {
        const parent = m.parentNode;
        if (!parent) return;
        parent.replaceChild(document.createTextNode(m.textContent), m);
        parent.normalize();
      });
      marks = [];
      opened.forEach(d => { d.open = false; });
      opened = [];
      $$("#toc li").forEach(li => { li.hidden = false; });
      results.hidden = true;
      results.replaceChildren();
      document.body.classList.remove("searching");
    }

    function run(query) {
      clear();
      const needle = query.trim().toLowerCase();
      if (needle.length < 2) return;
      renderAll();
      document.body.classList.add("searching");
      const walker = document.createTreeWalker(book, NodeFilter.SHOW_TEXT, {
        acceptNode: n => n.parentElement.closest(".katex, svg, script, noscript, button, select, output, .sim, .notice")
          ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
      });
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);

      nodes.forEach(node => {
        let rest = node;
        let at = rest.data.toLowerCase().indexOf(needle);
        while (at >= 0) {
          const hit = rest.splitText(at);
          rest = hit.splitText(needle.length);
          const mark = el("mark", { text: hit.data });
          hit.replaceWith(mark);
          marks.push(mark);
          at = rest.data.toLowerCase().indexOf(needle);
        }
      });

      const groups = new Map();
      marks.forEach(mark => {
        let d = mark.closest("details");
        while (d) {
          if (!d.open) { d.open = true; opened.push(d); }
          d = d.parentElement.closest("details");
        }
        const home = mark.closest(".book-section, .chapter, .title-page");
        if (!groups.has(home)) groups.set(home, []);
        groups.get(home).push(mark);
      });

      // Filter the contents to matching sections and their chapters.
      $$("#toc .toc-ch").forEach(ch => {
        const chapterHit = groups.has(document.getElementById(ch.dataset.ch));
        let any = chapterHit;
        $$("ol li", ch).forEach(li => {
          const hit = groups.has(document.getElementById($("a", li).dataset.sec));
          li.hidden = !hit;
          any = any || hit;
        });
        ch.hidden = !any;
      });

      const list = el("ol");
      groups.forEach((found, home) => {
        const heading = $("h2, h1", home);
        const first = found[0];
        const block = first.closest("p, li, td, th, dd, dt, h1, h2, h3, h4, summary, figcaption") || first.parentElement;
        const copy = block.cloneNode(true);
        $$(".katex", copy).forEach(k => k.replaceWith("[…]"));
        const text = copy.textContent.replace(/\s+/g, " ");
        const pos = Math.max(0, text.toLowerCase().indexOf(needle));
        const snippet = el("small");
        snippet.append(
          (pos > 40 ? "…" : "") + text.slice(Math.max(0, pos - 40), pos),
          el("mark", { text: text.slice(pos, pos + needle.length) }),
          text.slice(pos + needle.length, pos + needle.length + 50) + "…"
        );
        const link = el("a", { href: "#" + (home.id || "book") },
          (heading ? heading.textContent : "Text") + " (" + found.length + ")", snippet);
        link.addEventListener("click", e => {
          e.preventDefault();
          first.scrollIntoView({ block: "center" });
          if (matchMedia("(max-width: 56rem)").matches) document.body.classList.add("toc-closed");
        });
        list.append(el("li", {}, link));
      });
      results.append(el("strong", { text: marks.length ? marks.length + " match" + (marks.length > 1 ? "es" : "") : "No matches. Try a shorter word." }), list);
      results.hidden = false;
      if (marks.length) setTOC(true);
      redrawAll();
    }

    input.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => run(input.value), 180);
    });
    document.addEventListener("keydown", e => {
      if (e.key === "/" && !e.target.closest("input, textarea, select")) { e.preventDefault(); input.focus(); }
      if (e.key === "Escape" && e.target === input) { input.value = ""; clear(); }
    });
  }

  /* ---------- 6. Toolbar, contents, back to top ---------- */
  function setTOC(open) {
    document.body.classList.toggle("toc-closed", !open);
    $("#btn-toc").setAttribute("aria-expanded", String(open));
  }

  function setupChrome() {
    const theme = $("#theme");
    const apply = name => {
      document.documentElement.dataset.theme = name;
      theme.value = name;
      redrawAll();
    };
    apply(store.get("theme", "ivory"));
    theme.addEventListener("change", () => { store.set("theme", theme.value); apply(theme.value); });

    const narrow = matchMedia("(max-width: 56rem)");
    setTOC(false);
    $("#btn-toc").addEventListener("click", () => setTOC(document.body.classList.contains("toc-closed")));
    $("#toc").addEventListener("click", e => { if (e.target.closest("a") && narrow.matches) setTOC(false); });

    document.addEventListener("click", e => {
      const link = e.target.closest('a[href^="#"]');
      if (!link || e.defaultPrevented || link.classList.contains("skip-link")) return;
      const target = document.getElementById(link.getAttribute("href").slice(1));
      if (!target) return;
      e.preventDefault();
      try { history.pushState(null, "", link.getAttribute("href")); } catch (error) { /* file:// */ }
      goTo(target);
    });

    const setAll = open => $$("details", book).forEach(d => { d.open = open; });
    $("#btn-expand").addEventListener("click", () => setAll(true));
    $("#btn-collapse").addEventListener("click", () => setAll(false));

    let beforePrint = [];
    addEventListener("beforeprint", () => {
      renderAll();
      beforePrint = $$("details:not([open])", book);
      beforePrint.forEach(d => { d.open = true; });
    });
    addEventListener("afterprint", () => beforePrint.forEach(d => { d.open = false; }));
    // The Print button opens the typeset PDF edition (keep it beside index.html).
    // Ctrl/Cmd+P still prints the page itself through the beforeprint handler above.
    const PRINT_PDF = "PHY0533_Mechanics_Waves_Heat_Radiation_Textbook.pdf";
    $("#btn-print").addEventListener("click", () => {
      const win = window.open(PRINT_PDF, "_blank", "noopener");
      if (!win) location.href = PRINT_PDF;   // pop-up blocked: open it in this tab instead
    });

    const bar = $(".toolbar");
    const measure = () => document.documentElement.style.setProperty("--bar-h", bar.offsetHeight + "px");
    measure();
    addEventListener("resize", measure);

    const top = $("#to-top");
    top.addEventListener("click", () => scrollTo({ top: 0 }));

    const spy = $$("#toc a[data-sec]")
      .map(a => ({ a, target: document.getElementById(a.dataset.sec) }))
      .filter(x => x.target);
    let ticking = false;
    let lastY = scrollY;
    addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        top.hidden = scrollY < 600;
        if (Math.abs(scrollY - lastY) > 8) {
          const hide = scrollY > lastY && scrollY > 200 && document.body.classList.contains("toc-closed") && !bar.contains(document.activeElement);
          document.body.classList.toggle("bar-hidden", hide);
          lastY = scrollY;
        }
        let current = null;
        spy.forEach(x => {
          if (x.target.offsetParent && x.target.getBoundingClientRect().top < 160) current = x;
        });
        spy.forEach(x => x.a.classList.toggle("current", x === current));
      });
    }, { passive: true });
  }

  /* ---------- 7. Simulation toolkit ---------- */
  const css = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  function slider(parent, label, min, max, step, value, format, onChange) {
    const input = el("input", { type: "range", min, max, step, value, "aria-label": label });
    const out = el("output", { text: format(value) });
    input.addEventListener("input", () => { out.textContent = format(Number(input.value)); onChange(); });
    parent.append(el("label", {}, label, input, out));
    return () => Number(input.value);
  }

  // A canvas that stays sharp on high-density screens and redraws on resize or theme change.
  function surface(parent, height, label, draw) {
    const canvas = el("canvas", { role: "img", "aria-label": label });
    canvas.style.height = height + "px";
    parent.append(canvas);
    const paint = () => {
      const w = canvas.clientWidth;
      if (!w) return;
      const ratio = window.devicePixelRatio || 1;
      if (canvas.width !== Math.round(w * ratio)) {
        canvas.width = Math.round(w * ratio);
        canvas.height = Math.round(height * ratio);
      }
      const g = canvas.getContext("2d");
      g.setTransform(ratio, 0, 0, ratio, 0, 0);
      g.clearRect(0, 0, w, height);
      g.font = "14px 'Crimson Pro', serif";
      draw(g, w, height);
    };
    if (window.ResizeObserver) new ResizeObserver(paint).observe(canvas);
    redraws.push(paint);
    return paint;
  }

  // Draws axes with ticks and returns data-to-pixel maps.
  function axes(g, box, xr, yr, xlabel, ylabel) {
    const X = v => box.x + (v - xr[0]) / (xr[1] - xr[0]) * box.w;
    const Y = v => box.y + box.h - (v - yr[0]) / (yr[1] - yr[0]) * box.h;
    const fmt = v => {
      if (v === 0) return "0";
      const a = Math.abs(v);
      return a >= 1e5 || a < 1e-2 ? v.toExponential(1) : String(Number(v.toPrecision(3)));
    };
    g.strokeStyle = css("--rule");
    g.fillStyle = css("--muted");
    g.lineWidth = 1;
    g.setLineDash([]);
    g.strokeRect(box.x, box.y, box.w, box.h);
    const nx = box.w < 260 ? 2 : 4;
    for (let i = 0; i <= nx; i++) {
      const v = xr[0] + (xr[1] - xr[0]) * i / nx;
      g.textAlign = i === nx ? "right" : "center";
      g.fillText(fmt(v), X(v), box.y + box.h + 15);
    }
    g.textAlign = "right";
    for (let i = 0; i <= 4; i++) {
      const v = yr[0] + (yr[1] - yr[0]) * i / 4;
      g.fillText(fmt(v), box.x - 5, Y(v) + 4);
    }
    g.textAlign = "center";
    g.fillText(xlabel, box.x + box.w / 2, box.y + box.h + 31);
    g.textAlign = "left";
    g.fillText(ylabel, box.x, box.y - 6);
    return { X, Y };
  }

  function plot(g, box, map, points, color, dash = []) {
    g.save();
    g.beginPath();
    g.rect(box.x, box.y, box.w, box.h);
    g.clip();
    g.beginPath();
    points.forEach(([x, y], i) => g[i ? "lineTo" : "moveTo"](map.X(x), map.Y(y)));
    g.strokeStyle = color;
    g.lineWidth = 2;
    g.setLineDash(dash);
    g.stroke();
    g.restore();
  }

  const range = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n);
  const dot = (g, x, y, color) => { g.fillStyle = color; g.beginPath(); g.arc(x, y, 5, 0, 2 * Math.PI); g.fill(); };
  const frame = (w, h, left = 58) => ({ x: left, y: 22, w: w - left - 14, h: h - 62 });

  /* ---------- 8. Simulations ---------- */
  const sims = {};

  sims.projectile = function (root, controls, readout) {
    const G = 9.81;
    let paint;
    const v0 = slider(controls, "Speed v₀", 5, 60, 1, 30, v => v + " m/s", () => update());
    const angle = slider(controls, "Angle θ₀", 1, 89, 1, 35, v => v + "°", () => update());
    const info = deg => {
      const a = deg * Math.PI / 180, v = v0();
      return { a, v, T: 2 * v * Math.sin(a) / G, H: (v * Math.sin(a)) ** 2 / (2 * G), R: v * v * Math.sin(2 * a) / G };
    };
    const path = p => range(0, p.T, 120).map(t => [p.v * Math.cos(p.a) * t, p.v * Math.sin(p.a) * t - G * t * t / 2]);
    paint = surface(root, 320, "Projectile trajectories for the chosen angle and its complement", (g, w, h) => {
      const main = info(angle()), twin = info(90 - angle());
      const box = frame(w, h);
      // Equal scale on both axes; framing depends on speed only, so changing the angle keeps the view.
      const needX = 1.08 * main.v * main.v / G, needY = 1.08 * main.v * main.v / (2 * G);
      const s = Math.min(box.w / needX, box.h / needY);
      const xr = [0, box.w / s], yr = [0, box.h / s];
      const map = axes(g, box, xr, yr, "x (m)", "y (m)");
      plot(g, box, map, path(twin), css("--blue"), [6, 5]);
      plot(g, box, map, path(main), css("--accent"));
      dot(g, map.X(main.R / 2), map.Y(main.H), css("--accent"));
    });
    function update() {
      const p = info(angle()), q = info(90 - angle());
      readout.textContent = `Solid θ₀ = ${angle()}°: T = ${p.T.toFixed(2)} s, H = ${p.H.toFixed(1)} m, R = ${p.R.toFixed(1)} m. ` +
        `Dashed 90° − θ₀ = ${90 - angle()}°: T = ${q.T.toFixed(2)} s, H = ${q.H.toFixed(1)} m, R = ${q.R.toFixed(1)} m. Same range, different flight.`;
      paint();
    }
    update();
  };

  sims.resonance = function (root, controls, readout) {
    // Dimensionless form (ω₀ = 1):  x'' + 2β x' + x = cos(r t), β = γ/ω₀, r = ω/ω₀.
    let paintWave, paintCurve;
    const beta = slider(controls, "Damping γ/ω₀", 0.02, 1.5, 0.01, 0.12, v => v.toFixed(2), () => update());
    const ratio = slider(controls, "Drive ω/ω₀", 0.1, 3, 0.01, 1, v => v.toFixed(2), () => update());
    const drive = el("input", { type: "checkbox" });
    drive.checked = true;
    drive.addEventListener("change", () => update());
    controls.append(el("label", {}, drive, "Driving force on"));
    const amp = (r, b) => 1 / Math.hypot(1 - r * r, 2 * b * r);

    function solve(b, r, on) {
      const deriv = (t, x, v) => [v, (on ? Math.cos(r * t) : 0) - 2 * b * v - x];
      const dt = 0.04, out = [];
      let x = on ? 0 : 1, v = 0;
      for (let t = 0; t <= 60; t += dt) {
        out.push([t, x]);
        const a = deriv(t, x, v);
        const c = deriv(t + dt / 2, x + a[0] * dt / 2, v + a[1] * dt / 2);
        const d = deriv(t + dt / 2, x + c[0] * dt / 2, v + c[1] * dt / 2);
        const e = deriv(t + dt, x + d[0] * dt, v + d[1] * dt);
        x += dt * (a[0] + 2 * c[0] + 2 * d[0] + e[0]) / 6;
        v += dt * (a[1] + 2 * c[1] + 2 * d[1] + e[1]) / 6;
      }
      return out;
    }

    paintWave = surface(root, 240, "Displacement against time, starting from rest or from release", (g, w, h) => {
      const data = solve(beta(), ratio(), drive.checked);
      const top = 1.1 * Math.max(...data.map(p => Math.abs(p[1])), 0.2);
      const box = frame(w, h);
      const map = axes(g, box, [0, 60], [-top, top], "ω₀t", drive.checked ? "x / (F₀/k): transient, then steady state" : "x / x₀: free damped motion");
      plot(g, box, map, data, css("--accent"));
    });
    paintCurve = surface(root, 260, "Resonance curves of amplitude and velocity amplitude against driving frequency", (g, w, h) => {
      const b = beta(), r = ratio();
      const rs = range(0, 3, 600);
      const peak = Math.max(...rs.map(x => amp(x, b)), ...rs.map(x => x * amp(x, b)));
      const box = frame(w, h);
      const map = axes(g, box, [0, 3], [0, 1.12 * peak], "ω/ω₀", "solid: amplitude A/(F₀/k) · dashed: velocity amplitude");
      plot(g, box, map, rs.map(x => [x, amp(x, b)]), css("--accent"));
      plot(g, box, map, rs.map(x => [x, x * amp(x, b)]), css("--blue"), [6, 5]);
      dot(g, map.X(r), map.Y(amp(r, b)), css("--accent"));
    });
    function update() {
      const b = beta(), r = ratio();
      const regime = Math.abs(b - 1) < 0.005 ? "critically damped" : b < 1 ? "underdamped" : "overdamped";
      const lag = Math.atan2(2 * b * r, 1 - r * r) * 180 / Math.PI;
      const peak = b < Math.SQRT1_2 ? "amplitude peak at ω/ω₀ = " + Math.sqrt(1 - 2 * b * b).toFixed(3) : "no amplitude peak (γ/ω₀ ≥ 0.707)";
      readout.textContent = `${regime}. Q = ${(1 / (2 * b)).toFixed(2)}, half-power bandwidth Δω/ω₀ = ${(2 * b).toFixed(2)}, ${peak}.` +
        (drive.checked ? ` At this drive: A = ${amp(r, b).toFixed(2)} F₀/k, phase lag δ = ${lag.toFixed(1)}°.` : "");
      paintWave();
      paintCurve();
    }
    update();
  };

  sims.fourier = function (root, controls, readout) {
    const waves = {
      square: {
        name: "Square", coef: n => n % 2 ? 4 / (Math.PI * n) : 0,
        target: x => Math.sign(Math.sin(x)), formula: "(4/π) Σ sin(nx)/n, odd n"
      },
      sawtooth: {
        name: "Sawtooth", coef: n => (n % 2 ? 2 : -2) / (Math.PI * n),
        target: x => (((x + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI) / Math.PI,
        formula: "(2/π) Σ (−1)ⁿ⁺¹ sin(nx)/n, all n"
      },
      triangle: {
        name: "Triangle", coef: n => n % 2 ? (((n - 1) / 2) % 2 ? -8 : 8) / (Math.PI * n) ** 2 : 0,
        target: x => 2 / Math.PI * Math.asin(Math.sin(x)), formula: "(8/π²) Σ (−1)^((n−1)/2) sin(nx)/n², odd n"
      }
    };
    const on = new Set([1, 2, 3, 5]);
    let paint;
    const select = el("select", { "aria-label": "Waveform" });
    Object.entries(waves).forEach(([k, v]) => select.append(el("option", { value: k, text: v.name })));
    controls.append(el("label", {}, "Waveform", select));
    const group = el("div", { class: "harmonics", role: "group", "aria-label": "Harmonics n = 1 to 9" });
    const buttons = range(1, 9, 8).map(n => {
      const b = el("button", { type: "button", text: String(n) });
      b.addEventListener("click", () => { on.has(n) ? on.delete(n) : on.add(n); update(); });
      group.append(b);
      return b;
    });
    controls.append(el("label", {}, "Harmonics n", group));
    select.addEventListener("change", () => update());

    paint = surface(root, 300, "Target waveform and the partial Fourier sum", (g, w, h) => {
      const wave = waves[select.value];
      const box = frame(w, h, 40);
      const map = axes(g, box, [-2 * Math.PI, 2 * Math.PI], [-1.4, 1.4], "x (rad)", "dashed: target · solid: partial sum");
      const xs = range(-2 * Math.PI, 2 * Math.PI, 800);
      plot(g, box, map, xs.map(x => [x, wave.target(x)]), css("--muted"), [5, 5]);
      on.forEach(n => {
        if (!wave.coef(n)) return;
        g.globalAlpha = 0.35;
        plot(g, box, map, xs.map(x => [x, wave.coef(n) * Math.sin(n * x)]), css("--blue"));
        g.globalAlpha = 1;
      });
      plot(g, box, map, xs.map(x => [x, [...on].reduce((s, n) => s + wave.coef(n) * Math.sin(n * x), 0)]), css("--accent"));
    });
    function update() {
      const wave = waves[select.value];
      buttons.forEach((b, i) => {
        const n = i + 1;
        b.disabled = wave.coef(n) === 0;
        b.setAttribute("aria-pressed", String(on.has(n) && !b.disabled));
      });
      const used = [...on].filter(n => wave.coef(n)).sort((a, b) => a - b);
      readout.textContent = `f(x) = ${wave.formula}. Active: ${used.length ? used.join(", ") : "none"}.`;
      paint();
    }
    update();
  };

  sims.carnot = function (root, controls, readout) {
    const R = 8.314, gamma = 5 / 3, V1 = 10;   // one mole of monatomic ideal gas, volumes in litres
    let paintPV, paintTS, phase = 0, playing = !matchMedia("(prefers-reduced-motion: reduce)").matches, last = null, visible = false;
    const hot = slider(controls, "Hot T₁", 350, 600, 5, 500, v => v + " K", () => update());
    const cold = slider(controls, "Cold T₂", 200, 340, 5, 300, v => v + " K", () => update());
    const exp = slider(controls, "Isothermal ratio V₂/V₁", 1.2, 3, 0.1, 2, v => v.toFixed(1), () => update());
    const play = el("button", { type: "button" });
    const label = () => { play.textContent = playing ? "Pause cycle" : "Run cycle"; };
    play.addEventListener("click", () => { playing = !playing; label(); wake(); });
    label();
    controls.append(play);

    function state() {
      const T1 = hot(), T2 = cold(), r = exp(), k = (T1 / T2) ** (1 / (gamma - 1));
      const V = [V1, r * V1, r * V1 * k, V1 * k];
      const S = R * Math.log(r);
      const adiabat = (Va, Ta, Vb) => range(Va, Vb, 60).map(v => [v, R * Ta * (Va / v) ** (gamma - 1) / v]); // kPa
      const isotherm = (Va, Vb, T) => range(Va, Vb, 60).map(v => [v, R * T / v]);
      const pv = [isotherm(V[0], V[1], T1), adiabat(V[1], T1, V[2]), isotherm(V[2], V[3], T2), adiabat(V[3], T2, V[0])];
      const ts = [[[0, T1], [S, T1]], [[S, T1], [S, T2]], [[S, T2], [0, T2]], [[0, T2], [0, T1]]];
      return { T1, T2, V, S, pv, ts, Q1: T1 * S, Q2: T2 * S };
    }
    function drawCycle(g, box, map, legs, current) {
      const colors = [css("--accent"), css("--muted"), css("--blue"), css("--muted")];
      g.beginPath();
      legs.flat().forEach(([x, y], i) => g[i ? "lineTo" : "moveTo"](map.X(x), map.Y(y)));
      g.globalAlpha = 0.12; g.fillStyle = css("--accent"); g.fill(); g.globalAlpha = 1;
      legs.forEach((leg, i) => plot(g, box, map, leg, colors[i], i % 2 ? [6, 4] : []));
      legs.forEach((leg, i) => { g.fillStyle = css("--ink"); g.textAlign = "left"; g.fillText("abcd"[i], map.X(leg[0][0]) + 5, map.Y(leg[0][1]) - 5); });
      const leg = legs[Math.floor(current)], f = current % 1;
      const pos = f * (leg.length - 1), j = Math.floor(pos), u = pos - j;
      const next = leg[Math.min(j + 1, leg.length - 1)];
      dot(g, map.X(leg[j][0] + u * (next[0] - leg[j][0])), map.Y(leg[j][1] + u * (next[1] - leg[j][1])), css("--ink"));
    }
    paintPV = surface(root, 290, "Carnot cycle on a pressure-volume diagram", (g, w, h) => {
      const s = state(), box = frame(w, h);
      const top = 1.1 * s.pv[0][0][1];
      const map = axes(g, box, [0, 1.1 * s.V[2]], [0, top], "V (L)", "P (kPa)");
      drawCycle(g, box, map, s.pv, phase);
    });
    paintTS = surface(root, 250, "Carnot cycle on a temperature-entropy diagram", (g, w, h) => {
      const s = state(), box = frame(w, h);
      const map = axes(g, box, [-0.15 * s.S, 1.15 * s.S], [150, 650], "S − S_a (J/K)", "T (K)");
      drawCycle(g, box, map, s.ts, phase);
    });
    const phaseNote = el("p", { class: "sim-readout" });
    root.append(phaseNote);
    const names = ["a → b: isothermal expansion at T₁ (heat Q₁ absorbed)", "b → c: adiabatic expansion (T falls to T₂)",
      "c → d: isothermal compression at T₂ (heat Q₂ rejected)", "d → a: adiabatic compression (T rises to T₁)"];
    function update() {
      const s = state();
      readout.textContent = `η = 1 − T₂/T₁ = ${(100 * (1 - s.T2 / s.T1)).toFixed(1)}%. Q₁ = ${s.Q1.toFixed(0)} J, Q₂ = ${s.Q2.toFixed(0)} J, ` +
        `net work W = ${(s.Q1 - s.Q2).toFixed(0)} J per cycle (1 mol, monatomic gas).`;
      paintPV();
      paintTS();
    }
    let frameId = 0;
    function note() {
      const text = names[Math.floor(phase)];
      if (phaseNote.textContent !== text) phaseNote.textContent = text;
    }
    function tick(time) {
      frameId = 0;
      if (!playing || !visible) return;
      if (last !== null) {
        phase = (phase + Math.min(time - last, 100) / 1800) % 4;
        paintPV();
        paintTS();
        note();
      }
      last = time;
      frameId = requestAnimationFrame(tick);
    }
    function wake() {
      if (frameId || !playing || !visible) return;
      last = null;
      frameId = requestAnimationFrame(tick);
    }
    update();
    note();
    // Animate only while the widget is on screen.
    if (window.IntersectionObserver) new IntersectionObserver(e => { visible = e[0].isIntersecting; wake(); }).observe(root);
    else { visible = true; wake(); }
  };

  sims.blackbody = function (root, controls, readout) {
    const h = 6.62607015e-34, c = 2.99792458e8, k = 1.380649e-23, b = 2.897771955e-3, sigma = 5.670374419e-8;
    let paint;
    const temp = slider(controls, "Temperature T", 1000, 10000, 100, 5800, v => v + " K", () => update());
    const planck = (l, T) => 8 * Math.PI * h * c / (l ** 5 * Math.expm1(h * c / (l * k * T)));
    const rj = (l, T) => 8 * Math.PI * k * T / l ** 4;
    paint = surface(root, 340, "Planck spectrum compared with the Rayleigh-Jeans law, with the Wien peak marked", (g, w, ht) => {
      const T = temp(), lm = b / T, box = frame(w, ht);
      const peak = planck(lm, T), top = 1.4 * peak;
      // Wavelength axis in nanometres; energy density in mJ m⁻³ nm⁻¹ (= J m⁻⁴ × 1e-6).
      const unit = 1e-6;
      const map = axes(g, box, [0, 4000], [0, top * unit], "wavelength λ (nm)", "energy density (mJ m⁻³ nm⁻¹)");
      g.globalAlpha = 0.16; g.fillStyle = css("--amber");
      g.fillRect(map.X(380), box.y, map.X(750) - map.X(380), box.h);
      g.globalAlpha = 1; g.fillStyle = css("--muted"); g.textAlign = "center";
      g.fillText("visible", map.X(565), box.y + 14);
      const nm = range(20, 4000, 700);
      plot(g, box, map, nm.map(l => [l, Math.min(rj(l * 1e-9, T), 10 * top) * unit]), css("--blue"), [6, 5]);
      plot(g, box, map, nm.map(l => [l, planck(l * 1e-9, T) * unit]), css("--accent"));
      plot(g, box, map, [[lm * 1e9, 0], [lm * 1e9, peak * unit]], css("--muted"), [3, 3]);
      dot(g, map.X(lm * 1e9), map.Y(peak * unit), css("--accent"));
    });
    function update() {
      const T = temp();
      readout.textContent = `Solid curve: Planck. Dashed curve: Rayleigh–Jeans. Wien peak λₘ = b/T = ${(b / T * 1e9).toFixed(0)} nm. Total emitted power per unit area σT⁴ = ${(sigma * T ** 4).toExponential(3)} W/m². ` +
        `Rayleigh–Jeans keeps rising as λ → 0, which is the ultraviolet catastrophe.`;
      paint();
    }
    update();
  };

  const simTitles = {
    projectile: "Projectile Motion & Complementary Angle Lab",
    resonance: "Damped & Forced Resonance Visualizer",
    fourier: "Fourier Waveform Synthesizer",
    carnot: "Carnot Engine Simulator: P–V and T–S",
    blackbody: "Blackbody Spectrum Explorer"
  };

  function setupSims() {
    $$("[data-sim]", book).forEach(root => {
      const kind = root.dataset.sim;
      if (!sims[kind]) return;
      const controls = el("div", { class: "sim-controls" });
      const readout = el("p", { class: "sim-readout", "aria-live": "polite" });
      root.classList.add("sim");
      root.replaceChildren(el("p", { class: "sim-title", text: simTitles[kind] }), controls, readout);
      sims[kind](root, controls, readout);
    });
  }

  // Used by spread.js (two-page view).
  window.BookApi = { renderAll, goTo, chunks: () => chunks };

  /* ---------- Start ---------- */
  function start() {
    const steps = [injectChapters, setupProgress, setupQuizzes, setupSims, typeset, setupSearch, setupChrome];
    steps.forEach(step => {
      // One broken chapter block must not take down the rest of the book.
      try { step(); } catch (error) { console.error(step.name + " failed:", error); }
    });
    if (document.fonts) document.fonts.ready.then(redrawAll);
    keepPlace();
    // After "load", so the browser's own jump to a #link cannot override this one.
    if (document.readyState === "complete") returnToPlace();
    else addEventListener("load", () => setTimeout(returnToPlace, 0));
  }
  start();
})();
