/* Reusable page pieces: service and customer cards, before/after slider, hours, hero, call-to-action. */
(function () {
  "use strict";
  const A = window.App, C = window.SITE_CONFIG, e = A.esc;

  A.serviceCard = (s) => `
    <article class="card service-card reveal" id="service-${e(s.id)}" data-category="${e(s.category)}">
      <button class="card-media zoomable" type="button" data-zoom="${e(s.image)}" data-caption="${e(s.name)}" aria-label="Enlarge photo: ${e(s.name)}">
        ${A.img(s.image, s.alt, 800)}
      </button>
      ${s.popular ? '<span class="badge">Popular</span>' : ""}
      <div class="card-body">
        <div class="card-title"><h3>${e(s.name)}</h3><p class="price">${e(A.price(s.price))}</p></div>
        <p class="meta">${A.icon("clock")} About ${e(A.duration(s.duration))}</p>
        <p>${e(s.description)}</p>
        <ul class="includes premium-only">${s.includes.map((i) => `<li>${e(i)}</li>`).join("")}</ul>
        <button type="button" class="btn btn-outline" data-book="${e(s.id)}">Book this service</button>
      </div>
    </article>`;

  A.customerCard = (c) => {
    const s = A.serviceById(c.service);
    const name = c.name || "Anonymous client";
    return `
    <figure class="card customer-card reveal">
      <button class="card-media zoomable" type="button" data-zoom="${e(c.photo)}" data-caption="${e(name)}${c.sample ? " (stock photo, sample profile)" : ""}" aria-label="Enlarge photo: ${e(name)}">
        ${A.img(c.photo, c.sample ? "Stock photo used for a sample customer profile" : name + " after a visit", 800)}
      </button>
      ${c.sample ? '<span class="badge badge-sample">Sample · not a real review</span>' : ""}
      <figcaption class="card-body">
        <blockquote>${e(c.review)}</blockquote>
        <p class="customer-name">${e(name)}</p>
        <p class="meta">${e(s ? s.name : c.service)}</p>
      </figcaption>
    </figure>`;
  };

  A.beforeAfter = (b, i) => {
    const demo = b.before === b.after;
    return `
    <figure class="ba reveal">
      <div class="ba-frame${demo ? " ba-demo" : ""}" style="--pos:50%">
        ${A.img(b.after, "After: " + b.title, 1200, 'class="ba-after"')}
        ${A.img(b.before, "Before: " + b.title, 1200, 'class="ba-before"')}
        <span class="ba-label ba-label-before">Before</span><span class="ba-label ba-label-after">After</span>
        <span class="ba-line" aria-hidden="true"></span>
        <input type="range" min="0" max="100" value="50" aria-label="Compare before and after: ${e(b.title)}" id="ba-${i}">
      </div>
      <figcaption><strong>${e(b.title)}</strong>
        ${b.sample ? `<span>Layout demonstration, not a real result${demo ? " (one stock photo with a filter)" : ""}. ${e(b.note)}</span>` : `<span>${e(b.note)}</span>`}
      </figcaption>
    </figure>`;
  };

  A.hoursList = () => {
    const today = A.shopNow().weekday;
    return `<ul class="hours">${C.hours.map((h, i) =>
      `<li class="${i === today ? "today" : ""}"><span>${e(h.day)}</span><span>${h.closed ? "Closed" : `${A.time12(h.open)} – ${A.time12(h.close)}`}</span></li>`).join("")}</ul>`;
  };

  A.hero = ({ image, eyebrow, title, text, actions = "", tall = false }) => `
    <section class="hero${tall ? " hero-tall" : ""}">
      <img class="hero-bg" src="${e(A.sized(image, 2000))}" alt="" fetchpriority="high">
      <div class="container hero-content">
        <p class="eyebrow">${e(eyebrow)}</p><h1>${e(title)}</h1><p class="lead">${e(text)}</p>
        ${actions ? `<div class="actions">${actions}</div>` : ""}
      </div>
    </section>`;

  A.ctaBand = () => `
    <section class="section section-dark cta">
      <div class="container reveal">
        <h2>Ready for a fresh cut?</h2>
        <p class="lead">Pick a service and a time. We will confirm your appointment.</p>
        <div class="actions">
          <button type="button" class="btn btn-primary" data-book>${e(C.buttons.book)}</button>
          <button type="button" class="btn btn-ghost" data-whatsapp>${e(C.buttons.whatsapp)}</button>
        </div>
      </div>
    </section>`;
})();
