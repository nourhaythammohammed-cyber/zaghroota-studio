# Zaghroota Studio — Custom Event Hand Fans & Invitations Website

A responsive, multi-page front-end website built from scratch using semantic **HTML5**, **CSS3** (Flexbox & CSS Grid), and vanilla **JavaScript (ES6+)** for **Zaghroota Studio**, a custom event stationery and wooden-stick hand fan brand based in Alexandria, Egypt.

## Pages Included
1. **`index.html` (Home):** Brand introduction, value proposition cards, and featured best-selling designs.
2. **`products.html` (Catalog):** Full collection of wedding, engagement, graduation, and invitation designs with live category filtering and instant keyword search.
3. **`gallery.html` (Event Gallery):** Showcase of real celebration setups and stationery suites.
4. **`about.html` (About & FAQ):** Studio story and an interactive JavaScript accordion answering common production and shipping questions.
5. **`order.html` (Custom Order & Saved List):** Interactive `localStorage` order summary paired with a custom order form validated in JavaScript.

## Technologies & Features
- **HTML5:** Semantic structure (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`) with unique `<title>` and `<meta name="description">` per page.
- **CSS3:** Custom CSS variables, consistent 3-color palette (Deep Burgundy, Warm Gold, Warm Cream), Google Fonts (`Playfair Display` + `Plus Jakarta Sans`), Flexbox/Grid layouts, and responsive breakpoints for mobile (`375px`), tablet (`768px`), and desktop (`1280px+`).
- **JavaScript (`js/main.js`):**
  1. Mobile hamburger navigation toggle.
  2. Persistent Dark/Light theme switcher (`localStorage`).
  3. Live category filter and real-time search input on the Catalog page.
  4. Persistent order list / cart saved in `localStorage` with live badge count.
  5. Interactive FAQ accordion.
  6. Custom JavaScript form validation with per-field error messages and confirmation feedback.

## Project Structure
```text
zaghroota-website/
├── index.html
├── products.html
├── gallery.html
├── about.html
├── order.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── main.js
└── images/
    ├── hero-fans.jpg
    ├── wedding-fan.jpg
    ├── engagement-fan.jpg
    ├── graduation-fan.jpg
    ├── birthday-fan.jpg
    └── invitation-suite.jpg
```

## How to Run Locally
1. Download or clone the repository.
2. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari), or serve the folder with VS Code Live Server.
