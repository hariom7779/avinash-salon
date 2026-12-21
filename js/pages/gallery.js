
/* Gallery page. Photos, before/after pairs and reviews come from js/data/gallery.js. */
(function () {
  "use strict";

  const A = window.App;
  const C = window.SITE_CONFIG;
  const e = A.esc;

  const settings = window.GALLERY_SETTINGS || {};
  const showCustomers = settings.showSatisfiedCustomers !== false;
  const showBeforeAfter = settings.showBeforeAfter !== false && window.BEFORE_AFTER.length > 0;
  const anySample = window.CUSTOMERS.some((c) => c.sample);

  document.getElementById("main").innerHTML = `
    ${A.hero({
      image: C.images.galleryHero,
      eyebrow: C.shop.name,
      title: showCustomers ? "Gallery & customers" : "Gallery",
      text: "Fades, classic cuts, modern styles and beard work from our salon."
    })}

    <section class="section section-feature" id="gallery">
      <div class="container">
        ${A.heading("Lookbook", "Style gallery")}

        <div class="filters" role="group" aria-label="Filter gallery">
          <button type="button" class="chip" data-filter="all" aria-pressed="true">All</button>
          ${window.GALLERY_CATEGORIES.map((c) => `
            <button type="button" class="chip" data-filter="${e(c.id)}" aria-pressed="false">${e(c.label)}</button>
          `).join("")}
        </div>

        <div class="gallery-grid">
          ${window.GALLERY.map((g) => `
            <button type="button" class="tile zoomable reveal"
              data-category="${e(g.category)}"
              data-zoom="${e(g.image)}"
              data-caption="${e(g.title)}"
              aria-label="Enlarge photo: ${e(g.title)}">
              ${A.img(g.image, g.alt, 800)}
              <span class="tile-caption">${e(g.title)}</span>
            </button>
          `).join("")}
        </div>
      </div>
    </section>

    ${showBeforeAfter ? `
      <section class="section section-dark" id="before-after">
        <div class="container">
          ${A.heading("Transformations", "Before and after", "Drag the slider to compare.")}
          <div class="grid grid-2">
            ${window.BEFORE_AFTER.map(A.beforeAfter).join("")}
          </div>
        </div>
      </section>
    ` : ""}

    ${showCustomers ? `
      <section class="section section-grey" id="customers">
        <div class="container">
          ${A.heading("Satisfied customers", "Fresh from the chair",
            anySample ? "Cards marked “Sample” use stock photos and example text. They are not real customers or reviews." : "")}
          <div class="grid grid-4 customers">
            ${window.CUSTOMERS.map(A.customerCard).join("")}
          </div>
        </div>
      </section>
    ` : ""}

    ${A.ctaBand()}
  `;
})();
