// Builds the 100-cell flag grids and fills them once when they scroll into view.
(() => {
  const CELLS = 100;
  const STEP_MS = 18;
  const grids = document.querySelectorAll(".flag-grid");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const build = (grid) => {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < CELLS; i += 1) fragment.appendChild(document.createElement("i"));
    grid.appendChild(fragment);
  };

  const fill = (grid) => {
    const count = Number(grid.dataset.count) || 0;
    const cells = grid.children;
    for (let i = 0; i < count; i += 1) {
      if (reduceMotion) cells[i].classList.add("on");
      else setTimeout(() => cells[i].classList.add("on"), i * STEP_MS);
    }
  };

  grids.forEach(build);

  if (reduceMotion || !("IntersectionObserver" in window)) {
    grids.forEach(fill);
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      fill(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.4 });

  grids.forEach((grid) => observer.observe(grid));
})();
