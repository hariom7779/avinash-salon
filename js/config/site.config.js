/* Site configuration: shop details, design, colours, contact, hours and page text.
   See README.md for how to edit each section. */

window.SITE_CONFIG = {

  /* ---------- 1. Design ----------
     "classic": light and clean. "premium": darker, larger photos, more animation.
     showDesignSwitcher adds a preview button for comparing the two designs. */
  design: "classic",
  showDesignSwitcher: false,

  /* ---------- 2. Shop identity ---------- */
  shop: {
    name: "New Avinash Salon & Parlour",
    suffix: "Unisex Salon",                    // small text under the name
    tagline: "Classic cuts. Modern confidence.",
    description: "A unisex salon in Pokhara offering haircuts, beard grooming, threading and facials in a calm, clean setting."
  },

  /* Leave "image" empty to show the initials, or set a file path such as "assets/images/logo.png". */
  logo: { image: "", initials: "AV" },

  /* ---------- 3. Colours ---------- */
  theme: {
    primary:    "#101D32",   // dark navy
    secondary:  "#171B22",   // deep charcoal
    accent:     "#315C91",   // classic blue (buttons, links)
    background: "#FFFFFF",   // main background
    surface:    "#F4F5F7",   // light grey sections
    text:       "#22262D"    // body text
  },

  /* ---------- 4. Page images ----------
     Use unsplash("photo-id") or a local file such as "assets/images/hero/home.jpg". */
  images: {
    homeHero:     unsplash("1781768526571-ef9c333279c7"),
    servicesHero: unsplash("1621605815971-fbc98d665033"),
    galleryHero:  unsplash("1759134198561-e2041049419c"),
    aboutMain:    unsplash("1585747860715-2ba37e788b70"),
    aboutDetail:  unsplash("1657105052497-f996284ffff8")
  },

  /* ---------- 5. Contact ----------
     whatsapp: country code + number, digits only. phoneDial: same with a leading +. */
  contact: {
    phoneDisplay: "+977 9813426906",
    phoneDial:    "+9779813426906",
    whatsapp:     "9779813426906",
    email:        "hariomthakur0915@gmail.com",
    address:      "Amarshing, Pokhara-10, Nepal",
    mapQuery:     "28.204778,83.999861",
    mapLink:      "https://www.google.com/maps?q=28.204778,83.999861",
    mapEmbedUrl:  ""
  },

  /* ---------- 6. Opening hours ----------
     24-hour "HH:MM". Closed day: { day: "Saturday", closed: true }.
     Keep the order Sunday to Saturday. */
  timeZone: "Asia/Kathmandu",
  hours: [
    { day: "Sunday",    open: "08:00", close: "20:00" },
    { day: "Monday",    open: "08:00", close: "20:00" },
    { day: "Tuesday",   open: "08:00", close: "20:00" },
    { day: "Wednesday", open: "08:00", close: "20:00" },
    { day: "Thursday",  open: "08:00", close: "20:00" },
    { day: "Friday",    open: "08:00", close: "20:00" },
    { day: "Saturday",  open: "09:00", close: "18:00" }
  ],

  /* ---------- 7. Social media (use "" to hide an icon) ---------- */
  social: {
    facebook:  "https://www.facebook.com/share/1QbPbmjwz8/",
    instagram: "",
    tiktok:    "https://www.tiktok.com/@thakur_boy1124?_r=1&_t=ZS-9C1fQEECJbI",
    youtube:   ""
  },

  /* ---------- 8. Navigation and button labels ----------
     galleryOnly is the menu label used while the Satisfied Customers section is hidden. */
  nav: { home: "Home", services: "Services & Pricing", gallery: "Gallery & Customers", galleryOnly: "Gallery" },
  buttons: {
    book: "Book an Appointment",
    bookShort: "Book Now",
    explore: "Explore Our Services",
    whatsapp: "WhatsApp Us",
    call: "Call Us"
  },

  currency: "NPR",

  /* ---------- 9. Home page text ---------- */
  home: {
    heroEyebrow: "Unisex Salon in Pokhara",
    heroTitle: "Sharp cuts, crafted with patience",
    aboutTitle: "Skilled care in every visit",
    aboutParagraphs: [
      "We believe a good haircut starts with listening. Before we begin, we talk through your hair type, your routine and the look you want.",
      "From a tidy classic cut to a clean skin fade, or a fresh facial and threading, every visit finishes with a neat result and honest advice on looking after it at home."
    ],
    aboutPoints: ["Consultation before every cut", "Clean towels and sanitised tools", "Clear prices in Nepalese Rupees"],
    whyTitle: "Why choose us",
    features: [
      { icon: "scissors", title: "Skilled barbering",   text: "Scissor work, clipper fades and razor-neat line-ups, shaped to suit your face and hair." },
      { icon: "shield",   title: "Hygiene first",       text: "Tools are cleaned between clients, with fresh towels and neck strips for each visit." },
      { icon: "tag",      title: "Honest pricing",      text: "Every service lists its price and time, so you know what to expect before you sit down." },
      { icon: "clock",    title: "Easy appointments",   text: "Send a request on WhatsApp or give us a call and choose a time that suits you." }
    ],
    featuredTitle: "Featured styles"
  },

  /* ---------- 10. Page titles and descriptions ----------
     Applied by JavaScript. Keep them in sync with the <title> and meta tags in each .html file,
     which is what link previews and some search engines read. */
  seo: {
    home: {
      title: "New Avinash Salon & Parlour | Unisex Salon in Pokhara",
      description: "Visit New Avinash Salon & Parlour in Pokhara for men's and women's haircuts, hairstyling, hair treatments, beard grooming and beauty services at affordable prices."
    },
    services: {
      title: "Salon Services & Prices | New Avinash Salon Pokhara",
      description: "Explore men's and women's haircuts, hairstyling, beard grooming, hair treatments and beauty services at New Avinash Salon & Parlour in Pokhara, Nepal."
    },
    gallery: {
      title: "Hairstyle Gallery | New Avinash Salon Pokhara",
      description: "Explore men's and women's hairstyles, haircuts and salon work from New Avinash Salon & Parlour in Pokhara, Nepal."
    }
  }

};
