
/* Services and prices (NPR).
   category: Haircuts, Beard, Grooming or Ladies. Services are grouped by category on the site.
   price: number only. duration: minutes.
   featured: show on the home page. popular: show a "Popular" badge. */

window.SERVICES = [
  // Haircuts
  {
    id: "classic-cut",
    name: "Classic Haircut",
    price: 250,
    duration: 30,
    category: "Haircuts",
    image: unsplash("1647140655214-e4a2d914971f"),
    alt: "Barber giving a classic men's haircut",
    description: "A clean, timeless haircut with a neat natural finish.",
    includes: ["Style consultation", "Scissor and clipper cut", "Neckline tidy"],
    featured: true,
    popular: true
  },
  {
    id: "taper-fade",
    name: "Taper Fade",
    price: 275,
    duration: 35,
    category: "Haircuts",
    image: unsplash("1783908688260-0c47404926f3"),
    alt: "Barber creating a clean taper fade",
    description: "A smooth gradual fade around the temples and neckline.",
    includes: ["Low or mid taper", "Smooth blending", "Styled finish"],
    featured: true,
    popular: true
  },
  {
    id: "skin-fade",
    name: "Skin Fade",
    price: 250,
    duration: 45,
    category: "Haircuts",
    image: unsplash("1599351431202-1e0f0137899a"),
    alt: "Barber creating a detailed skin fade",
    description: "A sharp skin-level fade with clean blending and edges.",
    includes: ["Fade consultation", "Detailed blending", "Sharp line-up"],
    featured: true,
    popular: false
  },
  {
    id: "textured-crop",
    name: "Textured Crop",
    price: 200,
    duration: 40,
    category: "Haircuts",
    image: unsplash("1521490878864-a50e9fcb5718"),
    alt: "Modern textured men's haircut",
    description: "A modern short haircut with textured layers and stylish shape.",
    includes: ["Textured top", "Clean sides", "Styling finish"],
    featured: true,
    popular: false
  },
  {
    id: "kids-cut",
    name: "Kids Haircut",
    price: 150,
    duration: 20,
    category: "Haircuts",
    image: "https://media.istockphoto.com/id/825461082/photo/5-year-old-getting-a-haircut.webp?a=1&b=1&s=612x612&w=0&k=20&c=K__omOJM1ln3Y_fiijUsFZKRV95YbuxMqynLeo1qQdo=",
    alt: "Five-year-old child getting a haircut at a barbershop",
    description: "A simple, neat and comfortable haircut for little ones.",
    includes: ["Simple haircut", "Neat sides and back", "Clean finish"],
    featured: false,
    popular: true
  },

  // Beard
  {
    id: "beard-trim",
    name: "Beard Trim & Shape",
    price: 100,
    duration: 20,
    category: "Beard",
    image: unsplash("1599011176306-4a96f1516d4d"),
    alt: "Barber trimming and shaping a man's beard",
    description: "A clean beard shape with balanced length and sharp edges.",
    includes: ["Beard trimming", "Cheek line shaping", "Neckline cleanup"],
    featured: false,
    popular: false
  },
  {
    id: "clean-shave",
    name: "Clean Shave",
    price: 130,
    duration: 20,
    category: "Beard",
    image: unsplash("1653875700318-c235ce6eb128"),
    alt: "Barber using a straight razor to shave a man's facial hair",
    description: "A smooth, clean shave for a fresh and neat appearance.",
    includes: ["Shaving foam application", "Traditional razor shave", "Clean and smooth finish"],
    featured: false,
    popular: true
  },
  {
    id: "combo",
    name: "Haircut + Beard Combo",
    price: 350,
    duration: 55,
    category: "Beard",
    image: unsplash("1503951914875-452162b0f3f1"),
    alt: "Man receiving a complete barber grooming service",
    description: "A fresh haircut and perfectly shaped beard in one visit.",
    includes: ["Standard haircut", "Beard shaping", "Final styling"],
    featured: true,
    popular: true
  },

  // Grooming
  {
    id: "hair-styling",
    name: "Hair Wash & Styling",
    price: 200,
    duration: 20,
    category: "Grooming",
    image: unsplash("1605497788044-5a32c7078486"),
    alt: "Barber washing and styling a client's hair",
    description: "A refreshing hair wash followed by professional styling.",
    includes: ["Hair wash", "Blow-dry", "Product styling"],
    featured: false,
    popular: false
  },

  // Ladies
  {
    id: "eyebrow-threading",
    name: "Eyebrow Threading",
    price: 100,
    duration: 10,
    category: "Ladies",
    image: unsplash("1790244342917-b08f24662dde"),
    alt: "Beautician shaping a woman's eyebrows",
    description: "Precise eyebrow threading for a clean and natural shape.",
    includes: ["Eyebrow shaping", "Gentle threading", "Clean finish"],
    featured: false,
    popular: true
  },
  {
    id: "upper-lip",
    name: "Upper Lip Threading",
    price: 100,
    duration: 10,
    category: "Ladies",
    image: "assets/images/gallery/lip-threading.jpg",
    alt: "Beauty threading treatment",
    description: "Gentle threading to remove unwanted upper lip hair.",
    includes: ["Upper lip threading", "Gentle technique", "Clean finish"],
    featured: false,
    popular: false
  },
  {
    id: "full-face-threading",
    name: "Full Face Threading",
    price: 300,
    duration: 25,
    category: "Ladies",
    image: "assets/images/gallery/full-face-threading.jpg",
    alt: "Woman receiving facial threading",
    description: "Complete facial threading for a neat appearance.",
    includes: ["Forehead threading", "Cheeks and chin", "Upper lip"],
    featured: false,
    popular: false
  },
  {
    id: "normal-facial",
    name: "Normal Facial",
    price: 550,
    duration: 45,
    category: "Ladies",
    image: unsplash("1761718210089-ba3bb5ccb54f"),
    alt: "Woman receiving a facial treatment",
    description: "A refreshing facial to cleanse and hydrate your skin.",
    includes: ["Face cleansing", "Facial massage", "Face mask"],
    featured: true,
    popular: true
  },
  {
    id: "face-cleanup",
    name: "Face Cleanup",
    price: 450,
    duration: 30,
    category: "Ladies",
    image: "assets/images/gallery/face-cleanup.jpg",
    alt: "Woman receiving a face cleansing treatment",
    description: "A simple facial cleanup for refreshed-looking skin.",
    includes: ["Face cleansing", "Gentle exfoliation", "Moisturizing"],
    featured: false,
    popular: false
  }
];
