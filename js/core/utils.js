/* Shared helpers: formatting, shop time, links and icons. */
(function () {
  "use strict";
  const C = window.SITE_CONFIG;

  /* Escapes text for safe use in HTML */
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* Adds a width to Unsplash links; local and other URLs are left unchanged */
  const sized = (src, w) => src.startsWith("https://images.unsplash.com/") ? src + "&w=" + w : src;

  const img = (src, alt, w = 800, extra = "") =>
    `<img src="${esc(sized(src, w))}" alt="${esc(alt)}" loading="lazy" decoding="async" ${extra}>`;

  const price = (n) => `${C.currency} ${Number(n).toLocaleString("en-IN")}`;
  const duration = (m) => m < 60 ? `${m} min` : `${Math.floor(m / 60)} hr${m % 60 ? " " + (m % 60) + " min" : ""}`;
  const serviceById = (id) => window.SERVICES.find((s) => s.id === id);

  const time12 = (t) => {
    const [h, m] = t.split(":").map(Number);
    return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
  };

  /* Current date and time at the shop (not the visitor's location) */
  const shopNow = () => {
    const p = {};
    new Intl.DateTimeFormat("en-CA", { timeZone: C.timeZone, year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date()).forEach((x) => (p[x.type] = x.value));
    const date = `${p.year}-${p.month}-${p.day}`;
    return { date, time: `${p.hour}:${p.minute}`, weekday: new Date(date + "T00:00:00Z").getUTCDay() };
  };

  const openStatus = () => {
    const now = shopNow(), d = C.hours[now.weekday];
    if (!d.closed && now.time >= d.open && now.time < d.close) return { open: true, text: `Open now · until ${time12(d.close)}` };
    if (!d.closed && now.time < d.open) return { open: false, text: `Closed · opens today at ${time12(d.open)}` };
    return { open: false, text: "Closed now" };
  };

  /* A phone number counts as set only if it has enough digits and no placeholder X */
  const isSet = (num) => !/x/i.test(num) && num.replace(/\D/g, "").length >= 8;
  const telLink = () => (isSet(C.contact.phoneDial) ? "tel:" + C.contact.phoneDial : "#");

  const mapLink = () => C.contact.mapLink || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(C.contact.mapQuery);
  const mapEmbed = () => C.contact.mapEmbedUrl || "https://www.google.com/maps?output=embed&q=" + encodeURIComponent(C.contact.mapQuery);

  const icons = {
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    tag: '<path d="M20 13 11 22l-9-9V4h9z"/><circle cx="7" cy="9" r="1.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    pin: '<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    chat: '<path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z"/>',
    facebook: '<path d="M15 3h-2a4 4 0 0 0-4 4v3H6v4h3v7h4v-7h3l1-4h-4V7.5c0-.6.4-1 1-1h2z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
    tiktok: '<path d="M14 3v12a4 4 0 1 1-4-4M14 3c0 3 2.5 5 5 5"/>',
    youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z"/>'
  };
  const icon = (n) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[n] || icons.scissors}</svg>`;

  const heading = (eyebrow, title, text = "") =>
    `<header class="section-head reveal"><p class="eyebrow">${esc(eyebrow)}</p><h2>${esc(title)}</h2>${text ? `<p class="lead">${esc(text)}</p>` : ""}</header>`;

  window.App = { esc, sized, img, price, duration, serviceById, time12, shopNow, openStatus, isSet, telLink, mapLink, mapEmbed, icon, heading };
})();
