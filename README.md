# New Avinash Unisex Salon

A responsive, three-page website for New Avinash Unisex Salon in Pokhara, Nepal.

The website includes:

- **Home** – Salon introduction and featured services.
- **Services & Pricing** – Service descriptions and prices.
- **Gallery** – Photos and optional customer sections.
- **Appointment Booking** – A booking form that opens WhatsApp with the customer's appointment details.

## Technologies

- HTML5
- CSS3
- JavaScript
- Google Fonts
- Unsplash images
- WhatsApp integration
- Google Maps

No frameworks, build tools, or package installations are required.

## Project Structure

```text
new-avinash-salon/
├── index.html
├── services.html
├── gallery.html
├── README.md
├── .nojekyll
├── assets/
│   └── images/
│       ├── gallery/
│       ├── hero/
│       ├── services/
│       ├── customers/
│       └── before-after/
├── css/
│   ├── styles.css
│   └── premium.css
└── js/
    ├── config/
    │   ├── site.config.js
    │   └── images.js
    ├── core/
    │   ├── app.js
    │   ├── components.js
    │   └── utils.js
    ├── data/
    │   ├── services.js
    │   └── gallery.js
    └── pages/
        ├── home.js
        ├── services.js
        └── gallery.js
```

## Getting Started

No installation is needed.

Open `index.html` in a browser, or run a local server from the project directory:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Website Configuration

Most business information and website settings can be updated from:

`js/config/site.config.js`

This includes:

- Salon name and description
- Contact information
- Address and map location
- Opening hours
- Social media links
- Website colours and design
- Navigation and button labels
- Page titles and descriptions

### Services and Pricing

Edit `js/data/services.js` to update service names, descriptions, prices and durations.

Prices are entered as numbers in NPR.

### Gallery and Photos

Edit `js/data/gallery.js` to manage gallery images and optional sections.

To add your own photos:

1. Place the image inside the appropriate folder in `assets/images/`.
2. Use simple filenames without spaces.
3. Update the corresponding image path in the JavaScript configuration.
4. Update the image description (`alt` text).

### Optional Sections

The website includes configurable sections for:

- Before and After
- Satisfied Customers
- Premium Design
- Design Preview Switcher

These can be enabled or disabled through their respective settings in the JavaScript files.

Only publish customer photographs, names or reviews with their permission.

## Appointment Booking

Customers can submit their preferred appointment date, time and service through the booking form.

The website prepares a WhatsApp message containing the booking details. Customers send the message directly to the salon, which can then confirm the appointment.

No database or online booking system is required.

## Deployment

The website can be hosted using GitHub Pages.

1. Push the project files to a GitHub repository.
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**.
4. Choose `main` and `/ (root)`.
5. Click **Save**.

The website will be available through the GitHub Pages address assigned to the repository.

Custom domain configuration is optional.

---

**Project:** New Avinash Unisex Salon  
**Location:** Pokhara, Nepal  
**Version:** 1.0.0
