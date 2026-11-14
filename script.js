// 1) Respect "reduce motion": show the still poster instead of the looping video.
const video = document.querySelector(".hero__video");
if (video && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  video.pause();
  video.removeAttribute("autoplay");
}

// 2) Projects page
const tiles = [...document.querySelectorAll(".tile")];
const filters = [...document.querySelectorAll("[data-filter]")];

const LABELS = { physical: "Physical design", digital: "Digital design", research: "Research" };

// Filter: show only tiles in the chosen category.
function applyFilter(category) {
  tiles.forEach((t) => {
    t.hidden = !(category === "all" || t.dataset.category.split(" ").includes(category));
  });
}

if (tiles.length) {
  filters.forEach((btn) =>
    btn.addEventListener("click", () => {
      const active = btn.getAttribute("aria-pressed") === "true";
      const next = active ? "all" : btn.dataset.filter;   // click again to clear
      filters.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === next)));
      applyFilter(next);
    })
  );

  // Pop-up: opens when anywhere on a project box is clicked.
  const modal = document.getElementById("project-modal");
  const $ = (id) => document.getElementById(id);

  tiles.forEach((tile) =>
    tile.addEventListener("click", () => {
      const img = tile.querySelector("img");
      $("modal-img").src = img.src;
      $("modal-img").alt = img.alt;
      $("modal-img-link").href = img.src;
      $("modal-title").textContent = tile.querySelector(".tile__title").textContent;
      $("modal-desc").textContent = tile.querySelector(".tile__desc").textContent;

      const tags = $("modal-tags");
      tags.replaceChildren(
        ...tile.dataset.category.split(" ").map((c) => {
          const li = document.createElement("li");
          li.textContent = LABELS[c] || c;
          return li;
        })
      );

      modal.showModal();
      modal.querySelector(".modal__text").scrollTop = 0;
    })
  );

  modal.addEventListener("click", (e) => {
    // close on the Close button or a click on the dark backdrop
    if (e.target === modal || e.target.closest("[data-close]")) modal.close();
  });
}
