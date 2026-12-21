# New Avinash Salon & Parlour Website

A three-page static website for New Avinash Salon & Parlour, a unisex salon in Pokhara, Nepal.
Pages: Home, Services & Pricing, and Gallery. Visitors can request an appointment through a form
that opens WhatsApp with a ready-written message.

**Version:** 1.0.0
**Status:** Release candidate. The code has been checked in a headless browser, but the site has not yet been
published to GitHub Pages or tested on real phones. Update this line after your own checks.

## Technologies

Plain HTML, CSS and JavaScript. No frameworks, no dependencies, no build step.
Fonts (Google Fonts), stock photos (Unsplash) and the map (Google Maps) load from the internet.

## Folder structure

```
.
├── index.html               Home
├── services.html            Services & Pricing
├── gallery.html             Gallery
├── README.md
├── .nojekyll                Tells GitHub Pages to serve the files as they are
├── css/
│   ├── styles.css           Styles for both designs
│   └── premium.css          Extra styles for the optional "premium" design
├── js/
│   ├── config/
│   │   ├── site.config.js   Shop details, contact, hours, colours, text, design
│   │   └── images.js        Helper that builds Unsplash photo links
│   ├── data/
│   │   ├── services.js      Services and prices
│   │   └── gallery.js       Gallery photos, before/after pairs, customer reviews, section switches
│   ├── core/
│   │   ├── utils.js         Shared helpers (prices, hours, links, icons)
│   │   ├── components.js    Cards, hero, hours list, call-to-action
│   │   └── app.js           Header, footer, booking form, photo viewer, filters, animation
│   └── pages/               Page layouts: home.js, services.js, gallery.js
└── assets/images/
    ├── favicon.svg
    ├── placeholder.svg      Shown if a photo fails to load
    ├── welcomepic.jpeg      Welcome banner (not currently used on any page)
    ├── gallery/             Photos for services and the gallery
    └── hero/ services/ customers/ before-after/   Empty folders for your own photos
```

## Run locally

Open `index.html` in a browser. Or, from this folder, run a local server:

```
python3 -m http.server 8000
```

then open http://localhost:8000.

## Editing

Open the file in a text editor, change the text between the quotes (prices are plain numbers),
keep the quotes, commas and brackets, save and refresh the browser. If a page goes blank, press F12 and
read the Console: it names the file and line with the mistake, usually a missing quote or comma.

| What | File | Setting |
|------|------|---------|
| Shop name, tagline, description | `js/config/site.config.js` | `shop` |
| Logo | same | `logo.image` (file path) or `logo.initials` |
| Phone, WhatsApp, email, address, map | same | `contact` |
| Opening hours | same | `hours`, `timeZone` |
| Social media links | same | `social` (`""` hides an icon) |
| Colours | same | `theme` |
| Menu and button labels | same | `nav`, `buttons` |
| Home page text | same | `home` |
| Page titles and descriptions | same, and the top of each `.html` file | `seo` |
| Services and prices | `js/data/services.js` | `price` (NPR, number only), `duration` (minutes) |
| Gallery photos | `js/data/gallery.js` | `GALLERY` |
| Before/after pairs | same | `BEFORE_AFTER` |
| Customer reviews | same | `CUSTOMERS` |

**WhatsApp number:** country code plus number, digits only (`9779813426906`). `phoneDial` is the same with a leading `+`.

**Page titles:** the browser tab title comes from `seo` in the config, but link previews and some search engines
read the HTML directly. When you change a title or description, update both places.

### Services and prices

Each service is one block in `js/data/services.js`. Change `price`, `duration`, `name` or `description` in place.
To add a service, copy a whole block from `{` to `},`, paste it and give it a new unique `id`.
To remove one, delete its block. `category` groups the price list. `featured: true` shows it on the home page
(four fit best) and `popular: true` adds a "Popular" badge.

### Photos

1. Copy the photo into `assets/images/` (for example `assets/images/gallery/`).
2. Use simple file names with no spaces, such as `skin-fade.jpg`. Capital letters must match exactly on GitHub Pages.
3. Replace the whole `unsplash("...")` with the path:
   `image: "assets/images/gallery/skin-fade.jpg"`
4. Update the `alt` text to describe the photo.

Suggested sizes: hero 2000 px wide, services and gallery about 1200 px, customer photos upright (4:5),
each under about 300 KB. Page banner and About photos are set in `images` in `site.config.js`.

### Optional sections (on/off)

| Feature | Where | Setting | Now |
|---------|-------|---------|-----|
| Before and after section (Gallery page, and Home page in the premium design) | `js/data/gallery.js` | `GALLERY_SETTINGS.showBeforeAfter` | **off** |
| Satisfied Customers section (Gallery page) | `js/data/gallery.js` | `GALLERY_SETTINGS.showSatisfiedCustomers` | **off** |
| Premium design | `js/config/site.config.js` | `design: "premium"` (default `"classic"`) | classic |
| Design preview button | same | `showDesignSwitcher: true` (default `false`) | off |

Before turning on the first two, replace the placeholder content in `BEFORE_AFTER` and `CUSTOMERS`.
Use two real photos of the same client for each before/after pair and set `sample: false`.
Only publish a customer's photo, name or review with their permission, and set `sample: false` for real entries.
While the Customers section is off, the menu shows "Gallery"; when it is on, it shows "Gallery & Customers".
The sections disappear completely when off, so no gap is left on the page.

## Publish with GitHub Pages

1. Create a public repository on GitHub and upload the contents of this folder, so `index.html` is at the top level.
2. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then save.
3. After a minute or two the site is live at `https://USERNAME.github.io/REPOSITORY/`.

To update the site, edit the files and commit the changes to the same branch. The site refreshes after a short delay.

## How booking works

The form checks the chosen date and time against the opening hours, then opens WhatsApp with the details filled in.
The customer sends the message and the shop replies to confirm. There is no database or online calendar.

## Notes

Default photos are stock images from Unsplash and do not show the salon or its customers.
They are included as stand-ins until you add your own photos.
