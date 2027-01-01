"use strict";

// The masthead is opaque by default, including when scripts are unavailable.
const mast = document.querySelector(".mast");
if (mast) {
  const updateMast = () => mast.classList.toggle("at-top", window.scrollY < 12);
  updateMast();
  window.addEventListener("scroll", updateMast, { passive: true });
}

function setupIndex() {
  const list = document.getElementById("index-list");
  if (!list) return;
  const filters = document.querySelectorAll("[data-filter]");
  const layouts = document.querySelectorAll("[data-view]");
  const search = document.getElementById("search");
  const count = document.getElementById("count");
  const normalize = (text) =>
    text.normalize("NFKD").toLowerCase().replace(/[\u0300-\u036f]/g, "");
  const rows = Array.from(list.children, (row) => ({
    row, terms: normalize(row.dataset.search),
  }));
  let selection = "all";

  // Keep filters and the layout when returning from a project. Search terms
  // stay in the current history entry and never go into a public URL.
  function render(save = true) {
    const words = normalize(search.value).split(/\s+/).filter(Boolean);
    let matches = 0;
    for (const { row, terms } of rows) {
      const groupMatches = selection === "all" ||
        row.dataset.group === selection ||
        (selection === "public" && row.dataset.public === "true");
      row.hidden = !groupMatches || !words.every((word) => terms.includes(word));
      if (!row.hidden) matches++;
    }
    count.firstElementChild.textContent = matches;
    count.lastElementChild.textContent = matches === 1 ? " project" : " projects";
    list.classList.toggle("short-list", matches <= 2);
    document.getElementById("index-empty").hidden = matches !== 0;
    filters.forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.filter === selection);
    });
    layouts.forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.view === list.dataset.layout);
    });
    if (save) {
      const gallery = { selection, query: search.value, layout: list.dataset.layout };
      try {
        history.replaceState({ ...history.state, gallery }, "");
      } catch {
        // Browsers can limit rapid history changes. Filtering still works.
      }
    }
  }
  const saved = history.state?.gallery;
  selection = saved?.selection || "all";
  search.value = saved?.query || "";
  list.dataset.layout = saved?.layout || "grid";
  filters.forEach((button) => button.addEventListener("click", () => {
    selection = button.dataset.filter;
    render();
  }));
  layouts.forEach((button) => button.addEventListener("click", () => {
    list.dataset.layout = button.dataset.view;
    render();
  }));
  search.addEventListener("input", () => render());
  document.getElementById("reset").addEventListener("click", () => {
    search.value = "";
    selection = "all";
    render();
    search.focus();
  });
  render(false);
  document.getElementById("controls").hidden = false;
  search.parentElement.hidden = false;
}

function setupShowcase() {
  const area = document.querySelector(".featured");
  if (!area) return;
  const slides = area.querySelectorAll(".showcase");
  const controls = area.querySelector(".stepper");
  const [previous, next] = controls.querySelectorAll("button");
  let current = 0;
  function show(step) {
    const focused = document.activeElement === slides[current];
    slides[current].hidden = true;
    current = (current + step + slides.length) % slides.length;
    slides[current].hidden = false;
    document.getElementById("slide-number").textContent = String(current + 1).padStart(2, "0");
    if (focused) slides[current].focus({ preventScroll: true });
  }
  previous.addEventListener("click", () => show(-1));
  next.addEventListener("click", () => show(1));
  area.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    show(event.key === "ArrowLeft" ? -1 : 1);
  });
  let start;
  function horizontalDistance(touch) {
    const dx = touch.clientX - start.clientX;
    const dy = touch.clientY - start.clientY;
    return Math.abs(dx) > Math.abs(dy) * 1.5 ? dx : 0;
  }
  area.addEventListener("touchstart", (event) => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  // Avoid a horizontal browser fling absorbing the next tap. Leave scrolling,
  // pinching and small movements during a normal tap to the browser.
  area.addEventListener("touchmove", (event) => {
    if (start && event.cancelable && Math.abs(horizontalDistance(event.touches[0])) > 8) {
      event.preventDefault();
    }
  }, { passive: false });
  area.addEventListener("touchcancel", () => { start = null; });
  area.addEventListener("touchend", (event) => {
    if (!start) return;
    const dx = horizontalDistance(event.changedTouches[0]);
    if (Math.abs(dx) > 50) {
      if (event.cancelable) event.preventDefault();
      show(dx < 0 ? 1 : -1);
    }
    start = null;
  }, { passive: false });
  controls.hidden = false;
}

function setupMotion() {
  const root = document.documentElement;
  const button = document.getElementById("motion-control");
  const board = document.getElementById("portfolio-board");
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const storageKey = "portfolio.motion";
  let paused = root.dataset.motion === "paused";
  let boardVisible = false;

  function update() {
    const running = !preference.matches && !paused && !document.hidden;
    root.dataset.motion = paused ? "paused" : "playing";
    root.toggleAttribute("data-backdrop-running", running);
    board?.toggleAttribute("data-ambient-active", running && boardVisible);
    if (!button) return;
    button.hidden = preference.matches;
    button.title = paused ? "Resume motion" : "Pause motion";
    button.setAttribute("aria-label", button.title);
  }
  button?.addEventListener("click", () => {
    paused = !paused;
    try {
      if (paused) localStorage.setItem(storageKey, "paused");
      else localStorage.removeItem(storageKey);
    } catch {
      // Keep the control usable even if storage is disabled.
    }
    update();
  });
  preference.addEventListener("change", update);
  document.addEventListener("visibilitychange", update);
  window.addEventListener("storage", (event) => {
    if (event.key !== storageKey && event.key !== null) return;
    paused = event.newValue === "paused";
    update();
  });
  update();

  if (!mast || !("IntersectionObserver" in window)) return;
  function finishEntrance(event) {
    if (event.animationName === "arrive") event.target.classList.remove("arrived");
  }
  document.addEventListener("animationend", finishEntrance);
  document.addEventListener("animationcancel", finishEntrance);
  // Never hide content while waiting for the observer. Each item can only
  // enter once, including when people search, switch layouts or scroll back.
  const entrances = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (!paused && !preference.matches && !entry.target.matches(":focus-within")) {
        entry.target.classList.add("arrived");
      }
    }
  });
  document.querySelectorAll(".index-card, .note, .about-copy, .next-case").forEach(
    (element) => entrances.observe(element),
  );
  if (board) {
    const observer = new IntersectionObserver(([entry]) => {
      boardVisible = entry.isIntersecting && entry.intersectionRatio >= 0.15;
      update();
    }, { threshold: [0, 0.15] });
    observer.observe(board);
  }
}

setupIndex();
setupShowcase();
setupMotion();
