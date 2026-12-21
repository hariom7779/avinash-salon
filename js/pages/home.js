
/* Home page. Text comes from site.config.js; services and before/after pairs from js/data. */
(function () {
  "use strict";
  const A = window.App, C = window.SITE_CONFIG, H = C.home, e = A.esc;
  const featured = window.SERVICES.filter((s) => s.featured);
  const showBeforeAfter = (window.GALLERY_SETTINGS || {}).showBeforeAfter !== false && window.BEFORE_AFTER.length > 0;

  document.getElementById("main").innerHTML = `
    ${A.hero({ tall: true, image: C.images.homeHero, eyebrow: H.heroEyebrow, title: H.heroTitle,
      text: `${C.shop.name}. ${C.shop.description}`,
      actions: `<button type="button" class="btn btn-primary" data-book>${e(C.buttons.book)}</button>
                <a class="btn btn-ghost" href="services.html">${e(C.buttons.explore)}</a>` })}

    <div class="strip"><div class="container strip-inner">
      <p><span class="dot ${A.openStatus().open ? "dot-open" : ""}"></span>${e(A.openStatus().text)}</p>
      <p>${A.icon("pin")}<a href="${e(A.mapLink())}" target="_blank" rel="noopener">${e(C.contact.address)}</a></p>
      <p>${A.icon("phone")}<a href="${e(A.telLink())}" data-call>${e(C.contact.phoneDisplay)}</a></p>
    </div></div>

    <section class="section" id="about"><div class="container split">
      <div class="reveal">
        <p class="eyebrow">About us</p><h2>${e(H.aboutTitle)}</h2>
        ${H.aboutParagraphs.map((p) => `<p>${e(p)}</p>`).join("")}
        <ul class="checks">${H.aboutPoints.map((p) => `<li>${e(p)}</li>`).join("")}</ul>
        <a class="text-link" href="gallery.html">See our gallery →</a>
      </div>
      <div class="collage reveal">
        ${A.img(C.images.aboutMain, "Leather barber chair inside a barbershop", 900, 'class="collage-main"')}
        ${A.img(C.images.aboutDetail, "Barber working with shears and a comb", 600, 'class="collage-detail"')}
      </div>
    </div></section>

    <section class="section section-grey"><div class="container">
      ${A.heading("The experience", H.whyTitle)}
      <div class="grid grid-4">${H.features.map((f) => `
        <article class="feature reveal">${A.icon(f.icon)}<h3>${e(f.title)}</h3><p>${e(f.text)}</p></article>`).join("")}
      </div>
    </div></section>

    <section class="section section-feature"><div class="container">
      ${A.heading("Signature work", H.featuredTitle, "A few of our most requested services.")}
      <div class="grid grid-4">${featured.map((s) => `
        <a class="style-tile reveal" href="services.html#service-${e(s.id)}">
          ${A.img(s.image, s.alt, 700)}
          <span class="style-info"><strong>${e(s.name)}</strong><span>${e(A.price(s.price))} · ${e(A.duration(s.duration))}</span></span>
        </a>`).join("")}
      </div>
      <p class="center"><a class="btn btn-outline" href="services.html">View all services and prices</a></p>
    </div></section>

    ${showBeforeAfter ? `<section class="section section-dark premium-only"><div class="container">
      ${A.heading("Transformations", "Before and after", "Drag the slider to compare.")}
      <div class="grid grid-2">${window.BEFORE_AFTER.map(A.beforeAfter).join("")}</div>
    </div></section>` : ""}

    <section class="section" id="contact"><div class="container split split-top">
      <div class="reveal">
        <p class="eyebrow">Visit us</p><h2>Opening hours</h2>
        <p class="status">${e(A.openStatus().text)}</p>
        ${A.hoursList()}
      </div>
      <div class="reveal">
        <p class="eyebrow">Contact</p><h2>Find the shop</h2>
        <ul class="contact-list">
          <li>${A.icon("pin")}<a href="${e(A.mapLink())}" target="_blank" rel="noopener">${e(C.contact.address)}</a></li>
          <li>${A.icon("phone")}<a href="${e(A.telLink())}" data-call>${e(C.contact.phoneDisplay)}</a></li>
          <li>${A.icon("mail")}<a href="mailto:${e(C.contact.email)}">${e(C.contact.email)}</a></li>
        </ul>
        <iframe class="map" title="Map showing the shop location" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${e(A.mapEmbed())}"></iframe>
        <div class="actions">
          <button type="button" class="btn btn-primary" data-whatsapp>${e(C.buttons.whatsapp)}</button>
          <a class="btn btn-outline" href="${e(A.mapLink())}" target="_blank" rel="noopener">Get directions</a>
        </div>
      </div>
    </div></section>`;
})();
