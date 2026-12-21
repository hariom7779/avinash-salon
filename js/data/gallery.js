/* Gallery page data: section switches, gallery photos, before/after pairs and customer reviews. */

/* Optional sections: true = show, false = hide. */
window.GALLERY_SETTINGS = {
  showBeforeAfter: false,          // needs real before/after photos (see BEFORE_AFTER below)
  showSatisfiedCustomers: false    // needs real customer photos and reviews (see CUSTOMERS below)
};

/* Filter buttons. Each "id" must match a "category" in GALLERY. */
window.GALLERY_CATEGORIES = [
  { id: "fade",    label: "Fades" },
  { id: "classic", label: "Classic" },
  { id: "modern",  label: "Modern" },
  { id: "beard",   label: "Beard" },
  { id: "shop",    label: "The Shop" }
];

/* Gallery photos. Own photo example: image: "assets/images/gallery/fade-1.jpg" */
window.GALLERY = [
  { category: "fade",    title: "Fade in progress",     image: unsplash("1783908688260-0c47404926f3"), alt: "Barber in black gloves cutting a client's hair" },
  { category: "classic", title: "Scissor cut",          image: unsplash("1647140655214-e4a2d914971f"), alt: "Barber cutting hair with scissors" },
  { category: "beard",   title: "Beard shaping",        image: unsplash("1599011176306-4a96f1516d4d"), alt: "Barber trimming a beard with scissors" },
  { category: "modern",  title: "Blow-dry finish",      image: unsplash("1605497788044-5a32c7078486"), alt: "Barber blow-drying a man's hair" },
  { category: "fade",    title: "Razor detail",         image: unsplash("1599351431202-1e0f0137899a"), alt: "Barber detailing a haircut with a straight razor" },
  { category: "classic", title: "Comb and shears",      image: unsplash("1657105052497-f996284ffff8"), alt: "Barber using thinning shears and a comb" },
  { category: "beard",   title: "Full beard profile",   image: unsplash("1630827020718-3433092696e7"), alt: "Profile of a man with a thick beard and dark hair" },
  { category: "fade",    title: "Clipper work",         image: unsplash("1705976062088-5433328c2dcd"), alt: "Man having his hair cut by a barber" },
  { category: "beard",   title: "Scissor beard trim",   image: unsplash("1517832606299-7ae9b720a186"), alt: "Black and white photo of a beard being trimmed with scissors" },
  { category: "classic", title: "Traditional service",  image: unsplash("1503951914875-452162b0f3f1"), alt: "Man seated in a barber chair" },
  { category: "modern",  title: "Fresh styling",        image: unsplash("1648221122323-572c13a31663"), alt: "Barber styling a client's hair" },
  { category: "shop",    title: "Our tools",            image: unsplash("1621605815971-fbc98d665033"), alt: "Clippers, scissors and combs on a slate board" },
  { category: "shop",    title: "The classic chair",    image: unsplash("1621645582931-d1d3e6564943"), alt: "Black and silver barber chair" }
];

/* Before/after pairs: two photos of the same client, shared with permission, with sample: false.
   Entries that use the same photo for both sides, or have sample: true, are shown as a layout demo. */
window.BEFORE_AFTER = [
  { title: "Fade transformation",  note: "Replace with your own pair of photos.", sample: true,
    before: unsplash("1783908688260-0c47404926f3"), after: unsplash("1783908688260-0c47404926f3") },
  { title: "Beard transformation", note: "Replace with your own pair of photos.", sample: true,
    before: unsplash("1630827020718-3433092696e7"), after: unsplash("1630827020718-3433092696e7") }
];

/* Customer reviews. Replace these placeholders before showing the section.
   sample: false only for real customers who agreed to appear.
   name: "" shows "Anonymous client". service must match an id in services.js. */
window.CUSTOMERS = [
  { sample: true, name: "Customer Name A", service: "classic-cut",
    photo: unsplash("1618049049816-43a00d5b0c3d"), review: "Example text: describe how the visit went and what the client liked about the cut." },
  { sample: true, name: "",                service: "combo",
    photo: unsplash("1630827020718-3433092696e7"), review: "Example text: a short comment about the haircut and beard shaping goes here." },
  { sample: true, name: "Customer Name C", service: "taper-fade",
    photo: unsplash("1503951914875-452162b0f3f1"), review: "Example text: mention the blend, the service and whether they would return." },
  { sample: true, name: "Customer Name D", service: "hair-styling",
    photo: unsplash("1605497788044-5a32c7078486"), review: "Example text: a note about styling for a special occasion." }
];
