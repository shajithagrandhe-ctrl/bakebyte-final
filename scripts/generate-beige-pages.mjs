import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { MENU_MAIN, CHEF_MAIN, CHEF_TEASER } from "./page-sections.mjs";

const root = process.cwd();

const SPLASH_HTML = `
  <div class="splash-screen" hidden aria-label="Loading BAKE BYTE">
    <div class="splash-backdrop" aria-hidden="true"></div>
    <div class="splash-inner">
      <div class="splash-mark-wrap">
        <svg class="splash-ring" viewBox="0 0 160 160" aria-hidden="true">
          <circle class="track" cx="80" cy="80" r="74" />
          <circle class="arc" cx="80" cy="80" r="74" />
        </svg>
        <img class="splash-logo" src="assets/images/branding/logo-mark.png" width="108" height="108" alt="BAKE BYTE">
      </div>
      <div class="splash-brand">
        <div class="splash-wordmark" aria-label="BAKE BYTE">
          <span class="splash-word-mask" aria-hidden="true"><span class="splash-word">BAKE</span></span>
          <span class="splash-word-mask" aria-hidden="true"><span class="splash-word">BYTE</span></span>
        </div>
        <p class="splash-tagline">Homemade cakes · Ongole</p>
      </div>
      <div class="splash-progress" aria-hidden="true"><span></span></div>
    </div>
    <button type="button" class="splash-skip">Skip</button>
  </div>`;

function renderPage({ active, title, desc: description, main, bodyClass = "", needsInquiryScript = false, includeSplash = false }) {
  const anchors = { "index.html": "home", "cake-gallery.html": "cake-gallery", "menu.html": "menu", "about.html": "about-chef", "customization.html": "place-order", "faq.html": "faqs" };
  const continuous = bodyClass.includes("is-continuous-home");
  const navLink = (href, label, cls = "") =>
    `<a href="${continuous ? "" : "index.html"}#${anchors[href]}"${cls ? ` class="${cls}"` : ""}${active === href ? ` aria-current="${continuous ? "location" : "page"}"` : ""}>${label}</a>`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${title} | BAKE BYTE</title>
  <meta name="description" content="${description}">
  <meta name="theme-color" content="#f7f3ec">
  <script>(function(){var d=document.documentElement,r=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!r)d.classList.add('js');try{if(!r&&sessionStorage.getItem('bakebyte-tile-transition')){d.classList.add('is-tile-entering');}else if(!r&&${includeSplash ? "true" : "false"}&&!sessionStorage.getItem('bakebyte-arc-splash-v1')){d.classList.add('is-splash-pending');}}catch(e){}})();</script>
  <link rel="icon" href="favicon.ico" sizes="any">
  <link rel="icon" type="image/png" href="favicon.png" sizes="32x32">
  <link rel="apple-touch-icon" href="apple-touch-icon.png" sizes="180x180">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;1,400&amp;family=Plus+Jakarta+Sans:wght@400;500;600;700&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/beige.css?v=3">
  <link rel="stylesheet" href="assets/ui/app.css?v=11">
  <link rel="stylesheet" href="css/menu-and-chef.css?v=3">
  ${needsInquiryScript ? '<script src="js/inquiry.js" defer></script>' : ""}
  <script type="module" src="assets/ui/app.js?v=11"></script>
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ""}>
  <a class="skip" href="#main">Skip to content</a>

  <header class="site-header">
    <div class="order-announcement" aria-label="Bulk and event orders">
      <div class="announcement-window">
        <div class="announcement-track">
          <span>Bulk &amp; event orders welcome — let’s make your next celebration delicious.</span>
          <span aria-hidden="true">Bulk &amp; event orders welcome — let’s make your next celebration delicious.</span>
        </div>
      </div>
      <button type="button" class="announcement-toggle" aria-pressed="false" aria-label="Pause scrolling announcement">Pause</button>
    </div>
    <div class="container header-inner">
      <a class="brand" href="index.html" aria-label="BAKE BYTE home">
        <img class="brand-logo" src="assets/images/branding/logo-mark.png" width="40" height="40" alt="">
        <span class="brand-name">BAKE BYTE</span>
      </a>
      <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="site-nav">Menu</button>
      <nav class="nav" id="site-nav" aria-label="Main navigation">
        ${navLink("index.html", "Home")}
        ${navLink("menu.html", "Menu")}
        ${navLink("cake-gallery.html", "Cake gallery")}
        ${navLink("about.html", "About the Chef")}
        ${navLink("faq.html", "FAQ")}
      </nav>
    </div>
  </header>

  <main id="main">
    ${main}
  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="footer-brand" href="${continuous ? "" : "index.html"}#home">
            <img src="assets/images/branding/logo-mark.png" width="34" height="34" alt="">
            <span>BAKE BYTE</span>
          </a>
          <p>Fully customized homemade cakes baked fresh in Ongole for the moments you want to remember.</p>
          <p>At least 24 hours’ notice · Pickup only.</p>
        </div>
        <div>
          <h2>Explore</h2>
          <nav class="footer-links" aria-label="Footer navigation">
            <a href="${continuous ? "" : "index.html"}#home">Home</a>
            <a href="${continuous ? "" : "index.html"}#menu">Menu</a>
            <a href="${continuous ? "" : "index.html"}#cake-gallery">Cake gallery</a>
            <a href="${continuous ? "" : "index.html"}#about-chef">About the Chef</a>
            <a href="${continuous ? "" : "index.html"}#faqs">FAQ</a>
          </nav>
        </div>
        <div>
          <h2>Contact</h2>
          <nav class="footer-links" aria-label="Contact links">
            <a href="tel:+918008823037">8008823037</a>
            <a href="https://wa.me/918008823037" target="_blank" rel="noopener noreferrer">WhatsApp owner</a>
            <a href="https://www.instagram.com/bake.byte_ongole/" target="_blank" rel="noopener noreferrer">@bake.byte_ongole</a>
          </nav>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2026 BAKE BYTE · Ongole</span>
        <div class="footer-bottom-links">
          ${includeSplash ? '<button type="button" data-replay-splash>Replay intro</button>' : ""}
          <a href="privacy.html">Privacy policy</a>
        </div>
      </div>
    </div>
  </footer>
  ${includeSplash ? SPLASH_HTML : ""}
</body>
</html>
`;
}

const HOME_MAIN = `
  <section class="family-hero">
    <div class="family-float family-float--1" aria-hidden="true">
      <img src="assets/images/collections/bday-cakes/44.jpg" alt="" width="400" height="500" loading="eager">
    </div>
    <div class="family-float family-float--2" aria-hidden="true">
      <img src="assets/images/collections/bday-cakes/37.jpg" alt="" width="400" height="500" loading="eager">
    </div>
    <div class="family-float family-float--3" aria-hidden="true">
      <img src="assets/images/hero-enhanced.webp" alt="" width="400" height="500" loading="eager">
    </div>
    <div class="family-float family-float--4" aria-hidden="true">
      <img src="assets/images/collections/bday-cakes/40.jpg" alt="" width="400" height="500" loading="eager">
    </div>

    <div class="family-hero-inner">
      <h1 class="masked-reveal" data-masked-reveal>Your favorite homemade cakes.</h1>
      <p class="family-sub" data-reveal data-reveal-delay="0.1">Fully customized celebration cakes baked fresh to order in Ongole. Designing your dream cake has never been so simple.</p>
      <div class="family-actions" data-reveal data-reveal-delay="0.16">
        <a class="family-pill family-pill--dark" href="https://wa.me/918008823037" target="_blank" rel="noopener noreferrer" data-magnetic>Place order</a>
        <a class="family-pill family-pill--light" href="https://www.instagram.com/bake.byte_ongole/" target="_blank" rel="noopener noreferrer" data-magnetic>Reviews</a>
      </div>
      <div class="family-meta-row" data-reveal data-reveal-delay="0.22">
        <span>Place your order 24 hours prior.</span>
        <span>Call <a href="tel:+918008823037">8008823037</a></span>
      </div>
      <div class="family-mobile-strip" aria-hidden="true">
        <img src="assets/images/hero-enhanced.webp" alt="" loading="eager">
        <img src="assets/images/collections/bday-cakes/44.jpg" alt="" loading="eager">
        <img src="assets/images/collections/bday-cakes/37.jpg" alt="" loading="eager">
      </div>
    </div>
  </section>

  <section id="best-designs">
    <div id="best-designs-stream-root"></div>
  </section>

  ${CHEF_TEASER}



  <section class="section">
    <div class="container">
      <div class="family-cta-card" data-reveal>
        <span class="badge">Get started</span>
        <h2>Ready to plan your custom cake?</h2>
        <p>Share your celebration date, servings, flavor, and design idea. The owner replies personally on WhatsApp.</p>
        <div class="family-actions" style="padding-top: 10px">
          <a class="family-pill family-pill--dark" href="index.html#place-order" data-magnetic>Plan a cake</a>
          <a class="family-pill family-pill--light" href="https://wa.me/918008823037" target="_blank" rel="noopener noreferrer">Place order</a>
        </div>
      </div>
    </div>
  </section>
`;

const FAQ_MAIN = `
  <section class="section section-alt" id="faqs">
    <div class="container faq-centered">
      <div class="faq-centered-head">
        <span class="badge">FAQs</span>
        <h2 class="masked-reveal" data-masked-reveal>Frequently asked questions</h2>
        <p>Clear answers about timing, customization, pricing, and pickup before you send your inquiry.</p>
      </div>
      <div class="faq-list" data-reveal>
        <details class="faq-item" open>
          <summary>How soon should I place my cake inquiry?</summary>
          <div class="faq-answer">Please allow at least 24 hours before your preferred pickup date and time so your cake can be baked fresh and decorated with care.</div>
        </details>
        <details class="faq-item">
          <summary>How is pricing decided?</summary>
          <div class="faq-answer">Pricing depends on customization details, design complexity, and serving quantity. Share your approximate budget and the owner will confirm options directly.</div>
        </details>
        <details class="faq-item">
          <summary>Do you offer delivery?</summary>
          <div class="faq-answer">Orders are pickup only in Ongole. Collection timing and location details are shared directly by the owner when you discuss your order.</div>
        </details>
        <details class="faq-item">
          <summary>How do I place an order?</summary>
          <div class="faq-answer">Select Place order to open WhatsApp and chat directly with BAKE BYTE. Share your celebration date, servings, flavour, and design ideas. The owner will confirm availability, pricing, and pickup details.</div>
        </details>
        <details class="faq-item">
          <summary>Can I send my own cake design or photo?</summary>
          <div class="faq-answer">Yes. Share your reference links or photos directly in the WhatsApp chat with the owner.</div>
        </details>
      </div>
    </div>
  </section>
`;

const GALLERY_MAIN = `
  <section class="container page-intro">
    <span class="badge" data-reveal>Cake gallery</span>
    <h1 class="masked-reveal" data-masked-reveal>Every design, grouped by occasion.</h1>
    <p data-reveal data-reveal-delay="0.08">Explore real homemade creations across birthdays, engagements, bridal showers, and baby showers. Click any photo to inspect it closely.</p>
  </section>
  <section class="container">
    <div id="collections-root"></div>
  </section>
  <section class="section section-alt">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="badge">Instagram archive</span>
          <h2 class="masked-reveal" data-masked-reveal>Original Reels &amp; posts.</h2>
        </div>
        <a class="text-link" href="https://www.instagram.com/bake.byte_ongole/" target="_blank" rel="noopener noreferrer">@bake.byte_ongole ↗</a>
      </div>
      <div id="gallery-root"></div>
    </div>
  </section>
`;

const CUSTOMIZATION_MAIN = `
  <section class="container page-intro" style="padding-bottom: 24px">
    <span class="badge" data-reveal>Plan a cake</span>
    <h1 class="masked-reveal" data-masked-reveal>Tell us about your celebration.</h1>
  </section>
  <section class="container inquiry-shell">
    <div id="inquiry-root">
      <noscript>
        <div class="module-cell" style="border:1px solid var(--rule);border-radius:14px">
          <h2>Plan your custom cake.</h2>
          <div class="actions actions--left">
            <a class="btn btn-accent" href="https://wa.me/918008823037" target="_blank" rel="noopener noreferrer">Place order</a>
          </div>
        </div>
      </noscript>
    </div>
  </section>
`;

const PRIVACY_MAIN = `
  <section class="container page-intro">
    <span class="badge">Legal</span>
    <h1>Privacy policy</h1>
    <p>Last updated: 31 December 2026.</p>
  </section>
  <section class="container prose">
    <p>This page explains how this website handles your cake inquiry. For questions, contact BAKE BYTE at <a href="tel:+918008823037">8008823037</a>.</p>
    <h2>Your cake details</h2>
    <p>This website does not collect cake order details through a form or save them to a website database. You can share your event date, servings, flavour, design ideas, and budget directly with the owner on WhatsApp.</p>
    <h2>Continuing to WhatsApp</h2>
    <p>Selecting Place order opens a WhatsApp chat with BAKE BYTE. No message is sent automatically. BAKE BYTE receives the details you choose to send and the contact information shown by WhatsApp, to discuss availability, design, pricing, and pickup.</p>
    <h2>Storage and technical information</h2>
    <p>The website uses session storage only to remember that the intro animation has played in the current browser tab. It does not store order details there or add advertising trackers or analytics. Fonts are requested from Google Fonts.</p>
    <h2>Instagram and other services</h2>
    <p>Cake thumbnails are stored locally. Selecting an Instagram link opens Instagram, where its own privacy practices apply. WhatsApp also has its own privacy practices.</p>
    <p><a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">WhatsApp privacy policy</a> · <a href="https://privacycenter.instagram.com/policy/" target="_blank" rel="noopener noreferrer">Instagram privacy policy</a></p>
  </section>
`;

const continuousSection = (id, label, content) => `<section id="${id}" data-page-section aria-label="${label}">${content}</section>`;
const sectionHeading = (content) => content.replaceAll("<h1", "<h2").replaceAll("</h1>", "</h2>");
const CONTINUOUS_MAIN = [
  continuousSection("home", "Home", HOME_MAIN),
  continuousSection("menu", "Menu", sectionHeading(MENU_MAIN)),
  continuousSection("cake-gallery", "Cake gallery", sectionHeading(GALLERY_MAIN)),
  continuousSection("about-chef", "About the Chef", sectionHeading(CHEF_MAIN) + `<div id="place-order">${sectionHeading(CUSTOMIZATION_MAIN)}</div>`),
  FAQ_MAIN.replace('id="faqs"', 'id="faqs" data-page-section aria-label="FAQ"'),
].join("\n").replaceAll('href="index.html#', 'href="#');

const PAGES = [
  { file: "index.html", active: "index.html", title: "Custom homemade cakes", desc: "Fully customized homemade cakes in Ongole. Preorder at least 24 hours ahead. Pickup only.", main: CONTINUOUS_MAIN, bodyClass: "is-family-home is-continuous-home", includeSplash: true },
  { file: "cake-gallery.html", active: "cake-gallery.html", title: "Cake gallery", desc: "Explore homemade custom cake designs by occasion from BAKE BYTE Ongole.", main: GALLERY_MAIN },
  { file: "how-it-works.html", active: "about.html", title: "About the Chef", desc: "Meet the maker behind BAKE BYTE’s custom bakes and treats in Ongole.", main: CHEF_MAIN },
  { file: "customization.html", active: "customization.html", title: "Plan a cake", desc: "Place your custom cake order directly with BAKE BYTE on WhatsApp.", main: CUSTOMIZATION_MAIN },
  { file: "privacy.html", active: "privacy.html", title: "Privacy policy", desc: "How BAKE BYTE handles your cake inquiry and WhatsApp handoff.", main: PRIVACY_MAIN },
  // Keep legacy routes aligned with the clean beige shell so no external bookmark breaks
  { file: "menu.html", active: "menu.html", title: "Menu", desc: "Explore cakes, brownies, cheesecakes, cookies, desserts, and savouries. Custom bakes, bulk orders, and event treats from BAKE BYTE Ongole.", main: MENU_MAIN },
  { file: "about.html", active: "about.html", title: "About the Chef", desc: "Meet the maker behind BAKE BYTE’s custom bakes and treats in Ongole.", main: CHEF_MAIN },
  { file: "faq.html", active: "faq.html", title: "FAQs", desc: "Answers about 24-hour notice, pickup only, customization pricing, and how to order from BAKE BYTE.", main: FAQ_MAIN, bodyClass: "is-family-home" },
  { file: "contact.html", active: "customization.html", title: "Plan a cake", desc: "Place your custom cake order directly with BAKE BYTE on WhatsApp.", main: CUSTOMIZATION_MAIN },
];

for (const p of PAGES) {
  await writeFile(join(root, p.file), renderPage(p).replace(/^[\t ]+$/gm, ""), "utf8");
}

console.log(`Generated ${PAGES.length} clean minimal beige HTML pages.`);
