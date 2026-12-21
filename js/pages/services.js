/* Services and pricing page. Services come from js/data/services.js. */
(function () {
  "use strict";
  const A = window.App, C = window.SITE_CONFIG, e = A.esc, list = window.SERVICES;
  const categories = [...new Set(list.map((s) => s.category))];

  document.getElementById("main").innerHTML = `
    ${A.hero({ image: C.images.servicesHero, eyebrow: C.shop.name, title: "Services & pricing",
      text: "Clear prices in Nepalese Rupees, with the time to set aside for each visit." })}

    <section class="section section-feature"><div class="container">
      ${A.heading("Our services", "Choose your service")}
      <div class="filters" role="group" aria-label="Filter services">
        ${["All", ...categories].map((c, i) => `<button type="button" class="chip" data-filter="${e(i ? c : "all")}" aria-pressed="${i === 0}">${e(c)}</button>`).join("")}
      </div>
      <div class="grid grid-services">${list.map(A.serviceCard).join("")}</div>
    </div></section>

    <section class="section section-menu"><div class="container narrow">
      ${A.heading("At a glance", "Price list")}
      ${categories.map((cat) => `
        <div class="menu-group reveal"><h3>${e(cat)}</h3>
          <ul class="menu">${list.filter((s) => s.category === cat).map((s) => `
            <li><button type="button" data-book="${e(s.id)}">
              <span class="menu-name">${e(s.name)}<small>${e(A.duration(s.duration))}</small></span>
              <span class="leader" aria-hidden="true"></span>
              <span class="price">${e(A.price(s.price))}</span>
            </button></li>`).join("")}
          </ul>
        </div>`).join("")}
      <p class="note">Tap any line to request that service. Prices may vary for very long or thick hair; please ask first.</p>
    </div></section>
    ${A.ctaBand()}`;
})();
