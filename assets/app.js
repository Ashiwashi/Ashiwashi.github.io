(() => {
  // ---- Profile links: paste your LinkedIn URL here. Leave empty to hide the button.
  const LINKEDIN_URL = "";

  const root = document.documentElement;

  /* Theme toggle (system default, manual override) */
  const toggle = document.querySelector("[data-theme-toggle]");
  let theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  const moon = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';
  const sun = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const applyTheme = () => {
    root.setAttribute("data-theme", theme);
    toggle.innerHTML = theme === "dark" ? sun : moon;
    toggle.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);
  };
  applyTheme();
  toggle.addEventListener("click", () => { theme = theme === "dark" ? "light" : "dark"; applyTheme(); });

  /* Header border on scroll */
  const header = document.querySelector(".header");
  const onScroll = () => header.classList.toggle("header--scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* LinkedIn link */
  const li = document.querySelector("[data-linkedin]");
  if (li) { if (LINKEDIN_URL) li.href = LINKEDIN_URL; else li.remove(); }

  document.querySelector("[data-year]").textContent = new Date().getFullYear();

  /* Render projects */
  const projects = window.PROJECTS || [];
  const list = document.querySelector("[data-projects]");
  const count = document.querySelector("[data-count]");
  if (count) count.textContent = String(projects.length).padStart(2, "0");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  list.innerHTML = projects.map((p, i) => `
    <li class="project reveal">
      <button class="project__btn" type="button" data-open="${esc(p.id)}" aria-haspopup="dialog">
        <figure class="frame project__media">
          <img src="${esc(p.images[0].src)}" alt="${esc(p.images[0].alt)}" width="1200" height="900" loading="${i < 2 ? "eager" : "lazy"}" decoding="async">
        </figure>
        <div>
          <div class="project__meta mono"><span><span class="project__no">${esc(p.no)}</span> / ${esc(p.type)}</span><span>${esc(p.tools[0])}</span></div>
          <h3 class="project__title">${esc(p.title)}</h3>
          <p class="project__summary">${esc(p.summary)}</p>
          <dl class="project__key">${p.specs.slice(0, i < 2 ? 4 : 2).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
          <span class="project__open">Open project <span aria-hidden="true">→</span></span>
        </div>
      </button>
    </li>`).join("");

  /* Dialog */
  const sheet = document.querySelector("[data-sheet]");
  const $ = (sel) => sheet.querySelector(sel);
  const main = $("[data-main]");
  const thumbs = $("[data-thumbs]");

  const show = (p, idx) => {
    const im = p.images[idx];
    main.src = im.src; main.alt = im.alt;
    thumbs.querySelectorAll(".thumb").forEach((t, j) => t.setAttribute("aria-current", j === idx ? "true" : "false"));
  };

  const open = (id) => {
    const p = projects.find((x) => x.id === id);
    if (!p) return;
    $("[data-sheet-no]").textContent = `DWG ${p.no} / ${p.title.toUpperCase()}`;
    $("[data-sheet-type]").textContent = p.type;
    $("[data-sheet-title]").textContent = p.title;
    $("[data-sheet-summary]").textContent = p.summary;
    $("[data-sheet-specs]").innerHTML = p.specs.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("");
    $("[data-sheet-details]").innerHTML = p.details.map((d) => `<li>${esc(d)}</li>`).join("");
    $("[data-sheet-tools]").innerHTML = p.tools.map((t) => `<li>${esc(t)}</li>`).join("");
    thumbs.innerHTML = p.images.length > 1 ? p.images.map((im, j) => `
      <button class="thumb" type="button" role="listitem" data-idx="${j}" aria-label="Show view ${j + 1} of ${p.images.length}">
        <img src="${esc(im.src)}" alt="" width="1200" height="900" loading="lazy">
      </button>`).join("") : "";
    thumbs.onclick = (e) => { const b = e.target.closest(".thumb"); if (b) show(p, +b.dataset.idx); };
    show(p, 0);
    sheet.showModal();
    sheet.scrollTop = 0;
    if (history.replaceState) history.replaceState(null, "", `#${p.id}`);
  };

  list.addEventListener("click", (e) => { const b = e.target.closest("[data-open]"); if (b) open(b.dataset.open); });
  $("[data-close]").addEventListener("click", () => sheet.close());
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });
  sheet.addEventListener("close", () => { if (history.replaceState) history.replaceState(null, "", location.pathname + location.search); });

  // Deep link: /#spoked-wheel opens that project directly
  const openFromHash = () => {
    const hash = location.hash.slice(1);
    if (projects.some((p) => p.id === hash)) open(hash);
  };
  openFromHash();
  addEventListener("hashchange", openFromHash);

  /* Scroll reveal (opacity only) */
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    items.forEach((el) => io.observe(el));
  } else items.forEach((el) => el.classList.add("is-in"));
})();
