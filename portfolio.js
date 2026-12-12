(() => {
  "use strict";
  const rows = [...document.querySelectorAll("#index-list > li")];
  const filters = [...document.querySelectorAll("[data-filter]")];
  const search = document.getElementById("search");
  let selection = "all";
  const norm = (text) =>
    text
      .normalize("NFKD")
      .toLowerCase()
      .replace(/[\u0300-\u036f]/g, "");
  function render() {
    const words = norm(search.value.trim()).split(/\s+/).filter(Boolean);
    const matches = rows.filter(
      (row) =>
        (selection === "all" ||
          row.dataset.group === selection ||
          (selection === "public" && row.dataset.public === "true")) &&
        words.every((word) => norm(row.dataset.search).includes(word)),
    );
    const show = new Set(matches);
    rows.forEach((row) => {
      row.hidden = !show.has(row);
    });
    const msg = matches.length
      ? `${matches.length} project${matches.length === 1 ? "" : "s"}`
      : "0 matching projects";
    document.getElementById("count").textContent = msg;
    document.getElementById("index-empty").hidden = !!matches.length;
    filters.forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.filter === selection),
      ),
    );
  }
  document.getElementById("controls").hidden = false;
  filters.forEach((button) =>
    button.addEventListener("click", () => {
      selection = button.dataset.filter;
      render();
    }),
  );
  search.addEventListener("input", () => {
    render();
  });
  document.getElementById("reset").addEventListener("click", () => {
    search.value = "";
    selection = "all";
    render();
    search.focus();
  });
  render();
})();

// Keep the featured work still until the visitor chooses a different project.
(() => {
  const slides = [...document.querySelectorAll(".showcase")];
  const controls = document.querySelector(".stepper");
  if (slides.length < 2) return;
  let current = 0;
  const show = (step) => {
    slides[current].hidden = true;
    current = (current + step + slides.length) % slides.length;
    slides[current].hidden = false;
  };
  controls.firstElementChild.addEventListener("click", () => show(-1));
  controls.lastElementChild.addEventListener("click", () => show(1));
  controls.hidden = false;
})();

// Ambient telemetry is enhanced only when we can reliably stop it offscreen.
(() => {
  "use strict";
  const button = document.getElementById("motion-control");
  const board = document.getElementById("portfolio-board");
  if (!button || !board || !("IntersectionObserver" in window)) return;

  const root = document.documentElement;
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const label = button.querySelector(".motion-label");
  const storageKey = "portfolio.motion";
  let paused = root.dataset.motion === "paused";
  let boardVisible = false;

  function update() {
    root.toggleAttribute("data-motion-ready", !preference.matches);
    root.dataset.motion = paused ? "paused" : "playing";
    label.textContent = paused ? "Resume motion" : "Pause motion";
    board.toggleAttribute(
      "data-ambient-active",
      !preference.matches && !paused && boardVisible && !document.hidden,
    );
  }
  const observer = new IntersectionObserver(
    ([entry]) => {
      boardVisible = entry.isIntersecting && entry.intersectionRatio >= 0.15;
      update();
    },
    { threshold: [0, 0.15] },
  );
  observer.observe(board);
  button.addEventListener("click", () => {
    paused = !paused;
    try {
      if (paused) localStorage.setItem(storageKey, "paused");
      else localStorage.removeItem(storageKey);
    } catch {
      // Manual control still works for this page.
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
})();
