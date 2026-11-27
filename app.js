(() => {
  "use strict";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>';

  /* ---------- Nav ---------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const menuBtn = $("#menu-btn");
  const links = $("#nav-links");
  menuBtn.addEventListener("click", () => {
    const open = menuBtn.getAttribute("aria-expanded") !== "true";
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    links.classList.toggle("is-open", open);
  });
  links.addEventListener("click", (e) => {
    if (e.target.closest("a")) { menuBtn.setAttribute("aria-expanded", "false"); links.classList.remove("is-open"); }
  });

  const navMap = new Map($$(".nav-links a").map((a) => [a.getAttribute("href").slice(1), a]));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      const a = navMap.get(en.target.id);
      if (a && en.isIntersecting) { navMap.forEach((x) => x.classList.remove("is-current")); a.classList.add("is-current"); }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  navMap.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

  /* ---------- Reveal on scroll ---------- */
  const revealer = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-in");
      revealer.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  const watch = (els) => els.forEach((el, i) => {
    if (!el.style.getPropertyValue("--d")) el.style.setProperty("--d", `${(i % 6) * 70}ms`);
    revealer.observe(el);
  });

  /* ---------- Terminal typing ---------- */
  const term = $("#term");
  const script = [
    ["cmd", "whoami"],
    ["out", "youssef-salama"],
    ["cmd", "cat role.txt"],
    ["hi", "Junior Penetration Tester, eJPT certified"],
    ["cmd", "cat focus.txt"],
    ["out", "Web applications, networks, Active Directory"],
    ["cmd", "./status --now"],
    ["out", "Preparing for eCPPT, attacking AD on Hack The Box"],
    ["out", "Available February 2027"]
  ];
  const lineHtml = ([t, s]) => t === "cmd"
    ? `<span class="p">$</span> <span class="c">${esc(s)}</span>`
    : `<span class="${t === "hi" ? "h" : "o"}">${esc(s)}</span>`;

  if (reduce) {
    term.innerHTML = script.map(lineHtml).join("\n") + '\n<span class="p">$</span> <span class="cursor"></span>';
  } else {
    let done = "";
    let i = 0;
    const next = () => {
      if (i >= script.length) { term.innerHTML = done + '<span class="p">$</span> <span class="cursor"></span>'; return; }
      const [type, text] = script[i];
      if (type !== "cmd") { done += lineHtml(script[i]) + "\n"; term.innerHTML = done + '<span class="cursor"></span>'; i++; setTimeout(next, 260); return; }
      let k = 0;
      const typeChar = () => {
        k++;
        term.innerHTML = done + `<span class="p">$</span> <span class="c">${esc(text.slice(0, k))}</span><span class="cursor"></span>`;
        if (k < text.length) setTimeout(typeChar, 45 + Math.random() * 45);
        else { done += lineHtml(script[i]) + "\n"; i++; setTimeout(next, 320); }
      };
      typeChar();
    };
    setTimeout(next, 500);
  }

  /* ---------- Network background ---------- */
  const canvas = $("#net");
  const ctx = canvas.getContext("2d");
  let nodes = [], W = 0, H = 0, raf = 0, visible = true;
  const size = () => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(70, (W * H) / 16000));
    nodes = Array.from({ length: n }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.6 + 0.6, hot: Math.random() < 0.08
    }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    for (let a = 0; a < nodes.length; a++) {
      const p = nodes[a];
      for (let b = a + 1; b < nodes.length; b++) {
        const q = nodes[b];
        const dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
        if (d < 15000) {
          ctx.strokeStyle = `rgba(90,200,250,${0.16 * (1 - d / 15000)})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
    }
    nodes.forEach((p) => {
      ctx.fillStyle = p.hot ? "rgba(255,107,107,.9)" : "rgba(150,190,230,.7)";
      ctx.beginPath(); ctx.arc(p.x, p.y, p.hot ? p.r + 1 : p.r, 0, Math.PI * 2); ctx.fill();
      if (!reduce) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }
    });
    if (!reduce && visible) raf = requestAnimationFrame(draw);
  };
  size(); draw();
  window.addEventListener("resize", () => { cancelAnimationFrame(raf); size(); draw(); });
  new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
  }).observe(canvas);

  /* ---------- Counters ---------- */
  const countUp = (el) => {
    const end = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.decimals || "0", 10);
    if (reduce) { el.textContent = end.toFixed(dec); return; }
    const t0 = performance.now(), dur = 1400;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      el.textContent = (end * e).toFixed(dec);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const counterObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { countUp(en.target); counterObs.unobserve(en.target); } });
  }, { threshold: 0.6 });
  $$("[data-count]").forEach((el) => { el.textContent = reduce ? el.textContent : "0"; counterObs.observe(el); });

  /* ---------- Timeline progress ---------- */
  const tl = $("#timeline");
  const tlProgress = () => {
    const r = tl.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = Math.max(0, Math.min(1, (vh * 0.7 - r.top) / r.height));
    tl.style.setProperty("--progress", reduce ? 1 : p.toFixed(3));
  };
  tlProgress();
  window.addEventListener("scroll", tlProgress, { passive: true });

  /* ---------- Projects ---------- */
  const grid = $("#project-grid");
  const projects = window.PROJECTS || [];
  grid.innerHTML = projects.map((p) => `
    <article class="project reveal ${p.featured ? "is-featured" : ""} ${p.metric ? "has-metric" : ""}"
      data-id="${esc(p.id)}" data-kind="${esc(p.kinds[0])}" data-kinds="${esc(p.kinds.join(" "))}"
      tabindex="0" role="button" aria-haspopup="dialog" aria-label="${esc(p.title)}: ${esc(p.subtitle)}. Open details">
      <span class="p-top">
        <span class="p-label">${esc(p.label)}</span>
        ${p.status ? `<span class="p-status">${esc(p.status)}</span>` : ""}
      </span>
      <h3>${esc(p.title)}</h3>
      <span class="p-sub">${esc(p.subtitle)}</span>
      <span class="p-sum">${esc(p.summary)}</span>
      <span class="p-foot">
        <ul class="tags">${p.stack.slice(0, p.metric ? 3 : 4).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
        ${p.metric ? `<span class="metric"><b>${esc(p.metric.value)}</b><small>${esc(p.metric.label)}</small></span>` : ""}
      </span>
      <span class="p-open" aria-hidden="true">${arrow}</span>
    </article>`).join("");
  const cards = $$(".project", grid);
  watch(cards);

  // Keep rows full: the last one or two regular cards stretch to fill the row
  const balance = () => {
    const vis = cards.filter((c) => !c.classList.contains("is-hidden"));
    vis.forEach((c) => c.classList.toggle("span-3", false));
    vis.forEach((c) => c.classList.toggle("span-6", false));
    const feat = vis.filter((c) => c.classList.contains("is-featured"));
    const regular = vis.filter((c) => !c.classList.contains("is-featured"));
    if (feat.length % 2 === 1) feat[feat.length - 1].classList.add("span-6");
    const rest = regular.length % 3;
    if (rest === 2) regular.slice(-2).forEach((c) => c.classList.add("span-3"));
    if (rest === 1) regular[regular.length - 1].classList.add("span-6");
  };
  balance();

  // Cursor-following glow
  grid.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".project");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });

  // Filters
  $$(".chip").forEach((chip) => chip.addEventListener("click", () => {
    const f = chip.dataset.filter;
    $$(".chip").forEach((c) => { const on = c === chip; c.classList.toggle("is-active", on); c.setAttribute("aria-pressed", String(on)); });
    let n = 0;
    cards.forEach((card) => {
      const show = f === "all" || card.dataset.kinds.split(" ").includes(f);
      card.classList.remove("is-entering");
      card.classList.toggle("is-hidden", !show);
      if (show) {
        card.classList.add("is-in");
        card.style.setProperty("--d", `${n++ * 60}ms`);
        void card.offsetWidth;
        card.classList.add("is-entering");
      }
    });
    balance();
  }));

  // Details dialog
  const modal = $("#modal");
  const modalContent = $("#modal-content");
  const colors = { offensive: "--offensive", defensive: "--defensive", appsec: "--appsec", crypto: "--crypto", cloud: "--cloud" };
  let lastCard = null;
  grid.addEventListener("keydown", (e) => {
    if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("project")) { e.preventDefault(); e.target.click(); }
  });
  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".project");
    if (!card) return;
    const p = projects.find((x) => x.id === card.dataset.id);
    lastCard = card;
    $(".modal-inner", modal).style.setProperty("--c", `var(${colors[p.kinds[0]]})`);
    modalContent.innerHTML = `
      <span class="p-label" style="--c: var(${colors[p.kinds[0]]})">${esc(p.label)}${p.status ? `, ${esc(p.status.toLowerCase())}` : ""}</span>
      <h3 id="modal-title">${esc(p.title)}</h3>
      <p class="p-sub">${esc(p.subtitle)}</p>
      <ul class="points" style="--c: var(${colors[p.kinds[0]]})">${p.details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
      <ul class="tags">${p.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      <div class="actions">
        ${p.link ? `<a class="btn btn-primary" href="${esc(p.link)}" target="_blank" rel="noopener">View code on GitHub</a>` : `<span class="note">Code is private. Happy to walk through it in an interview.</span>`}
      </div>`;
    modal.showModal();
  });
  const closeModal = () => modal.close();
  $("#modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  modal.addEventListener("close", () => { if (lastCard) lastCard.focus(); });

  /* ---------- Featured certificates ---------- */
  const fc = $("#featured-certs");
  fc.innerHTML = (window.FEATURED_CERTS || []).map((c, i) => `
    <article class="fcert reveal ${i === 0 ? "is-main" : ""} ${c.state === "progress" ? "is-progress" : ""}">
      <span class="fcert-badge">${c.state === "progress" ? "In progress" : "Earned"}</span>
      <p class="fcert-code">${esc(c.code)}</p>
      <p class="fcert-name">${esc(c.name)}</p>
      <p class="fcert-meta">${esc(c.issuer)}, ${esc(c.date)}</p>
      ${c.state === "progress" ? '<div class="progress" role="img" aria-label="Preparation under way"><i></i></div>' : ""}
    </article>`).join("");
  watch($$(".fcert", fc));

  /* ---------- Certificate grid ---------- */
  const certs = window.CERTS || [];
  const certGrid = $("#cert-grid");
  const empty = $("#cert-empty");
  const search = $("#cert-search");
  let group = "security";
  const initials = (s) => {
    const words = s.split(/[\s-]+/).filter((w) => /^[A-Za-z]/.test(w) && !/^(of|the|and|de)$/i.test(w));
    if (words.length === 1 && /^[A-Z]{2,4}$/.test(words[0])) return words[0];
    return words.slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  };

  $$(".tab").forEach((t) => {
    const g = t.dataset.group;
    $("span", t).textContent = g === "all" ? certs.length : certs.filter((c) => c.group === g).length;
  });

  const renderCerts = () => {
    const q = search.value.trim().toLowerCase();
    const list = certs.filter((c) => (group === "all" || c.group === group) && (!q || `${c.name} ${c.issuer}`.toLowerCase().includes(q)));
    certGrid.innerHTML = list.map((c, i) => `
      <a class="cert" data-group="${esc(c.group)}" href="${esc(c.url)}" target="_blank" rel="noopener" style="--d:${Math.min(i, 12) * 40}ms"
         aria-label="${esc(c.name)}, ${esc(c.issuer)}, ${esc(c.date)}. Verify on Coursera">
        <span class="cert-issuer"><span class="cert-logo" aria-hidden="true">${esc(initials(c.issuer))}</span>${esc(c.issuer)}</span>
        <span class="cert-name">${esc(c.name)}</span>
        <span class="cert-foot"><span>${esc(c.date)}</span><span class="cert-verify">Verify ${arrow}</span></span>
      </a>`).join("");
    empty.hidden = list.length > 0;
  };
  renderCerts();

  $$(".tab").forEach((t) => t.addEventListener("click", () => {
    group = t.dataset.group;
    $$(".tab").forEach((x) => { const on = x === t; x.classList.toggle("is-active", on); x.setAttribute("aria-selected", String(on)); });
    renderCerts();
  }));
  search.addEventListener("input", () => {
    if (search.value && group !== "all") { group = "all"; $$(".tab").forEach((x) => { const on = x.dataset.group === "all"; x.classList.toggle("is-active", on); x.setAttribute("aria-selected", String(on)); }); }
    renderCerts();
  });

  // Gentle 3D tilt
  if (!reduce && window.matchMedia("(hover: hover)").matches) {
    certGrid.addEventListener("pointermove", (e) => {
      const card = e.target.closest(".cert");
      if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg) translateZ(6px)`;
    });
    certGrid.addEventListener("pointerout", (e) => {
      const card = e.target.closest(".cert");
      if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
    });
  }

  /* ---------- Everything else ---------- */
  watch($$(".reveal:not(.project):not(.fcert)"));
})();
