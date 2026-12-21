/* Shared behaviour for every page, run after the page script:
   theme, header, footer, booking form, photo viewer, filters and animations. */
(function () {
  "use strict";
  const A = window.App, C = window.SITE_CONFIG, e = A.esc;
  const root = document.documentElement, page = document.body.dataset.page;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ----- Design: from the config, or ?design=premium while the preview switch is on ----- */
  const VALID = ["classic", "premium"];
  let preview = null;
  if (C.showDesignSwitcher) {
    preview = new URLSearchParams(location.search).get("design");
    try {
      if (VALID.includes(preview)) sessionStorage.setItem("design", preview);
      else preview = sessionStorage.getItem("design");
    } catch (_) { /* storage unavailable: the URL parameter still works */ }
  }
  const design = VALID.includes(preview) ? preview : (VALID.includes(C.design) ? C.design : "classic");
  root.dataset.design = design;

  /* ----- Colours ----- */
  Object.entries(C.theme).forEach(([k, v]) => root.style.setProperty("--" + k, v));

  /* ----- Page title and description (same values as in each .html file) ----- */
  const seo = C.seo[page], fill = (t) => t.replaceAll("{shop}", C.shop.name);
  document.title = fill(seo.title);
  $('meta[name="description"]').content = fill(seo.description);

  /* ----- Structured data (schema.org) ----- */
  const ld = document.createElement("script");
  ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "HairSalon", name: C.shop.name,
    description: C.shop.description, address: { "@type": "PostalAddress", streetAddress: C.contact.address },
    ...(A.isSet(C.contact.phoneDial) ? { telephone: C.contact.phoneDial } : {}) });
  document.head.appendChild(ld);

  /* ----- Header and footer ----- */
  const logo = C.logo.image
    ? `<img class="logo-img" src="${e(C.logo.image)}" alt="">`
    : `<span class="logo-mark" aria-hidden="true">${e(C.logo.initials)}</span>`;
  const brand = `<a class="brand" href="index.html">${logo}<span><strong>${e(C.shop.name)}</strong><small>${e(C.shop.suffix)}</small></span></a>`;
  /* While the customers section is hidden the gallery page is just "Gallery" */
  const customersHidden = (window.GALLERY_SETTINGS || {}).showSatisfiedCustomers === false;
  const navLabel = (k) => (k === "gallery" && customersHidden && C.nav.galleryOnly) || C.nav[k];
  const pages = [["home", "index.html"], ["services", "services.html"], ["gallery", "gallery.html"]];
  const links = pages.map(([k, url]) => `<li><a href="${url}"${k === page ? ' aria-current="page"' : ""}>${e(navLabel(k))}</a></li>`).join("");

  $("#site-header").innerHTML = `<div class="container nav">${brand}
    <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="nav-menu" aria-label="Menu"><span></span><span></span><span></span></button>
    <nav id="nav-menu" aria-label="Main"><ul>${links}</ul>
      <button type="button" class="btn btn-primary btn-small" data-book>${e(C.buttons.bookShort)}</button></nav></div>`;

  const socials = Object.entries(C.social).filter(([, url]) => url)
    .map(([k, url]) => `<a href="${e(url)}" target="_blank" rel="noopener" aria-label="${k}">${A.icon(k)}</a>`).join("");

  $("#site-footer").innerHTML = `<div class="container footer-grid">
      <div>${brand}<p>${e(C.shop.tagline)}</p><div class="socials">${socials}</div></div>
      <div><h3>Pages</h3><ul>${links}</ul></div>
      <div><h3>Services</h3><ul>${window.SERVICES.slice(0, 5).map((s) => `<li><a href="services.html#service-${e(s.id)}">${e(s.name)}</a></li>`).join("")}</ul></div>
      <div><h3>Contact</h3><ul>
        <li><a href="${e(A.mapLink())}" target="_blank" rel="noopener">${e(C.contact.address)}</a></li>
        <li><a href="${e(A.telLink())}" data-call>${e(C.contact.phoneDisplay)}</a></li>
        <li><a href="mailto:${e(C.contact.email)}">${e(C.contact.email)}</a></li></ul></div>
    </div>
    <div class="container footer-base"><p>© ${new Date().getFullYear()} ${e(C.shop.name)}. All rights reserved.</p></div>`;

  /* ----- Floating buttons, booking form, photo viewer ----- */
  document.body.insertAdjacentHTML("beforeend", `
    <button type="button" class="fab" data-whatsapp aria-label="${e(C.buttons.whatsapp)}">${A.icon("chat")}<span>WhatsApp</span></button>
    ${C.showDesignSwitcher ? `<button type="button" class="design-switch" id="design-switch">Design: <b>${design}</b> · switch</button>` : ""}
    <div class="toast" role="status" aria-live="polite"></div>

    <dialog class="modal" id="booking" aria-labelledby="booking-title">
      <button type="button" class="close" data-close aria-label="Close">×</button>
      <h2 id="booking-title">${e(C.buttons.book)}</h2>
      <p class="note">This sends a request. Your time is booked once the shop confirms it.</p>
      <form id="booking-form">
        <label>Your name<input name="name" required maxlength="60" autocomplete="name"></label>
        <label>Service<select name="service" required><option value="">Choose a service</option>
          ${window.SERVICES.map((s) => `<option value="${e(s.id)}">${e(s.name)} — ${e(A.price(s.price))}</option>`).join("")}</select></label>
        <div class="row"><label>Date<input type="date" name="date" required></label><label>Time<input type="time" name="time" required></label></div>
        <label>Note (optional)<textarea name="note" rows="2" maxlength="300"></textarea></label>
        <p class="error" role="alert"></p>
        <button type="submit" class="btn btn-primary">Send request on WhatsApp</button>
        <button type="button" class="btn btn-outline" data-call>${e(C.buttons.call)}</button>
        <div class="fallback" hidden><p></p><textarea rows="6" readonly aria-label="Your appointment message"></textarea>
          <button type="button" class="btn btn-outline" id="copy-message">Copy message</button></div>
      </form>
    </dialog>

    <dialog class="lightbox" id="lightbox" aria-label="Photo viewer">
      <button type="button" class="close" data-close aria-label="Close">×</button>
      <button type="button" class="arrow prev" aria-label="Previous photo">‹</button>
      <figure><img alt=""><figcaption></figcaption></figure>
      <button type="button" class="arrow next" aria-label="Next photo">›</button>
    </dialog>`);

  let toastTimer;
  const toast = (msg) => {
    const t = $(".toast");
    /* Show above an open dialog, if any */
    ($("dialog[open]") || document.body).appendChild(t);
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 5000);
  };

  /* ----- Booking ----- */
  const modal = $("#booking"), form = $("#booking-form");
  const openBooking = (serviceId) => {
    form.elements.date.min = A.shopNow().date;
    if (serviceId) form.elements.service.value = serviceId;
    $(".error", form).textContent = ""; $(".fallback", form).hidden = true;
    modal.showModal();
  };

  const checkTime = (date, time) => {
    const now = A.shopNow();
    if (date < now.date || (date === now.date && time <= now.time)) return "Please choose a time in the future.";
    const d = C.hours[new Date(date + "T00:00:00Z").getUTCDay()];
    if (d.closed) return `We are closed on ${d.day}.`;
    if (time < d.open || time >= d.close) return `On ${d.day} we are open ${A.time12(d.open)} – ${A.time12(d.close)}.`;
    return "";
  };

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    const problem = !f.name.trim() ? "Please enter your name." : checkTime(f.date, f.time);
    $(".error", form).textContent = problem;
    if (problem) return;
    const s = A.serviceById(f.service);
    const message = [`Hello ${C.shop.name}, I would like to book an appointment.`, `Name: ${f.name.trim()}`,
      `Service: ${s.name} (${A.price(s.price)})`, `Date: ${f.date}`, `Time: ${A.time12(f.time)}`,
      f.note.trim() ? `Note: ${f.note.trim()}` : ""].filter(Boolean).join("\n");
    const box = $(".fallback", form);
    box.hidden = false; $("textarea", box).value = message;
    if (A.isSet(C.contact.whatsapp)) {
      $("p", box).textContent = "WhatsApp should open in a new tab. If it does not, copy this message.";
      window.open(`https://wa.me/${C.contact.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
    } else {
      $("p", box).textContent = "We could not open WhatsApp automatically. Please copy this message and send it to us.";
    }
    box.scrollIntoView({ block: "nearest" });
  });

  $("#copy-message").addEventListener("click", async () => {
    const area = $(".fallback textarea", form);
    try { await navigator.clipboard.writeText(area.value); toast("Message copied."); }
    catch (_) { area.select(); toast("Press Ctrl+C (or long-press) to copy."); }
  });

  /* ----- Photo viewer ----- */
  const box = $("#lightbox");
  let set = [], index = 0;
  const show = (i) => {
    index = (i + set.length) % set.length;
    const el = set[index], picture = $("img", box);
    picture.src = A.sized(el.dataset.zoom, 1600); picture.alt = el.dataset.caption;
    $("figcaption", box).textContent = el.dataset.caption;
  };
  $(".prev", box).addEventListener("click", () => show(index - 1));
  $(".next", box).addEventListener("click", () => show(index + 1));
  box.addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowLeft") show(index - 1);
    if (ev.key === "ArrowRight") show(index + 1);
  });

  /* ----- All clicks ----- */
  document.addEventListener("click", (ev) => {
    const hit = (s) => ev.target.closest(s);
    let el;
    if ((el = hit("[data-book]"))) { closeMenu(); openBooking(el.dataset.book); }
    else if (hit("[data-whatsapp]")) {
      if (A.isSet(C.contact.whatsapp)) window.open(`https://wa.me/${C.contact.whatsapp}?text=${encodeURIComponent(`Hello ${C.shop.name}, I would like to book an appointment.`)}`, "_blank", "noopener");
      else { openBooking(); toast("WhatsApp is not available right now. Fill in the form to prepare your message."); }
    }
    else if (hit("[data-call]")) {
      ev.preventDefault();
      if (A.isSet(C.contact.phoneDial)) location.href = "tel:" + C.contact.phoneDial;
      else toast("Phone calls are not available right now. Please use the booking form.");
    }
    else if (hit("[data-close]")) hit("dialog").close();
    else if ((el = hit("[data-zoom]"))) {
      set = $$("[data-zoom]", el.closest(".grid, .gallery-grid")).filter((x) => !x.closest("[hidden]"));
      const many = set.length > 1;
      $$(".arrow", box).forEach((b) => (b.hidden = !many));
      box.showModal(); show(set.indexOf(el));
    }
    else if ((el = hit("[data-filter]"))) {
      const value = el.dataset.filter, section = el.closest("section");
      $$("[data-filter]", section).forEach((b) => b.setAttribute("aria-pressed", String(b === el)));
      $$("[data-category]", section).forEach((item) => {
        item.hidden = value !== "all" && item.dataset.category !== value;
        item.classList.add("visible");
      });
    }
    else if (ev.target.matches("dialog")) {                  // click on the dark backdrop
      const r = ev.target.getBoundingClientRect();
      if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom || ev.target.id === "lightbox") ev.target.close();
    }
  });

  /* ----- Before / after slider ----- */
  document.addEventListener("input", (ev) => {
    const frame = ev.target.closest(".ba-frame");
    if (frame) frame.style.setProperty("--pos", ev.target.value + "%");
  });

  /* ----- Mobile menu ----- */
  const toggle = $(".nav-toggle"), header = $("#site-header");
  function closeMenu() { header.classList.remove("menu-open"); toggle.setAttribute("aria-expanded", "false"); }
  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("menu-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") closeMenu(); });
  const onScroll = () => header.classList.toggle("scrolled", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ----- Design preview switch: keeps the chosen design while browsing ----- */
  const switcher = $("#design-switch");
  if (switcher) switcher.addEventListener("click", () => {
    const url = new URL(location.href);
    url.searchParams.set("design", design === "classic" ? "premium" : "classic");
    location.href = url.href;
  });
  if (preview && VALID.includes(preview)) {
    $$('a[href$=".html"], a[href*=".html#"]').forEach((a) => {
      const [path, hash] = a.getAttribute("href").split("#");
      a.setAttribute("href", `${path}?design=${design}${hash ? "#" + hash : ""}`);
    });
  }

  /* ----- Missing or broken photo: show the placeholder image ----- */
  const fallback = (picture) => {
    if (picture.dataset.failed || !picture.getAttribute("src")) return;
    picture.dataset.failed = "1"; picture.src = "assets/images/placeholder.svg";
  };
  document.addEventListener("error", (ev) => { if (ev.target.tagName === "IMG") fallback(ev.target); }, true);
  $$("img").forEach((p) => { if (p.complete && p.getAttribute("src") && !p.naturalWidth) fallback(p); });

  /* ----- Fade-in on scroll ----- */
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.add("animate");
    const watch = new IntersectionObserver((entries) => entries.forEach((x) => {
      if (x.isIntersecting) { x.target.classList.add("visible"); watch.unobserve(x.target); }
    }), { rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach((el, i) => { el.style.setProperty("--delay", (i % 4) * 80 + "ms"); watch.observe(el); });
  }

  /* Scroll to a #section link once the page content exists */
  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) requestAnimationFrame(() => target.scrollIntoView());
  }
})();
