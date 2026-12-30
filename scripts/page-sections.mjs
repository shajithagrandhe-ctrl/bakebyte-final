import { readFile } from "node:fs/promises";

const menu = JSON.parse(await readFile(new URL("../src/menu-data.json", import.meta.url), "utf8"));
const escape = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const list = (items) => `<ul>${items.map((item) => `<li>${escape(item)}</li>`).join("")}</ul>`;

export const MENU_MAIN = `
  <section class="container page-intro menu-intro">
    <span class="badge">The menu</span>
    <h1>A little sweet.<br>A little savoury. All yours.</h1>
    <p>Custom bakes &amp; treats for every occasion, from a box of cookies to a celebration table.</p>
    <p class="menu-kicker">Everything is customisable to your requirements.</p>
  </section>
  <div class="container">
    <nav class="menu-jump-links" aria-label="Menu sections">
      ${menu.map((group) => `<a href="#${group.id}">${escape(group.name)}</a>`).join("\n      ")}
    </nav>
    <div class="bakery-menu">
      ${menu.map((group) => `<section class="bakery-menu-group" id="${group.id}" aria-labelledby="${group.id}-title">
        <h2 id="${group.id}-title">${escape(group.name)}</h2>
        <p>${escape(group.note)}</p>
        ${list(group.items)}
        ${group.flavours ? `<h3>Cheesecake flavours</h3>${list(group.flavours)}` : ""}
      </section>`).join("\n      ")}
    </div>
    <section class="menu-order-note">
      <span class="badge">Made for your occasion</span>
      <h2>A small treat or a whole celebration table?</h2>
      <p>We welcome bulk and event orders. Share your date, guest count, favourite treats, and theme on WhatsApp to discuss customisation, pricing, and availability.</p>
      <p>Pickup in Ongole. Please allow at least 24 hours for custom orders and enquire early for larger events.</p>
      <a class="btn btn-accent" href="https://wa.me/918008823037?text=Hi%20BAKE%20BYTE!%20I%27d%20like%20to%20enquire%20about%20your%20menu%20and%20event%20orders." target="_blank" rel="noopener noreferrer">Discuss your order ↗</a>
    </section>
  </div>`;

export const CHEF_MAIN = `
  <section class="container page-intro">
    <span class="badge">About the Chef</span>
    <h1>The hands behind<br>your happy moments.</h1>
    <p>A little introduction to the person behind BAKE BYTE.</p>
  </section>
  <section class="container chef-story" aria-labelledby="chef-story-title">
    <div class="chef-placeholder">
      <img src="assets/images/branding/logo-mark.png" width="100" height="102" alt="BAKE BYTE">
      <p>A face behind every bake.</p>
      <small>Chef portrait coming soon</small>
    </div>
    <div class="chef-copy">
      <p class="demo-note">Demo biography · This introduction is sample copy and will be updated with the chef’s name, story, and photograph.</p>
      <h2 id="chef-story-title">Made with care.<br>Finished with a personal touch.</h2>
      <!-- Demo biography: replace these paragraphs with the chef's approved story. -->
      <p>“For me, baking begins with a moment worth celebrating. A birthday, a gathering, or a little everyday treat — each one deserves something thoughtful.”</p>
      <p>“My favourite part is bringing an idea to the table: choosing flavours, exploring colours, and adding the small details that make a bake feel personal.”</p>
      <p>“Through BAKE BYTE, I hope to share a little warmth with every celebration, one custom bake at a time.”</p>
      <div class="chef-signature">With love, the BAKE BYTE kitchen</div>
      <a class="text-link" href="menu.html">Explore the menu →</a>
    </div>
  </section>`;

export const CHEF_TEASER = `
  <section class="container chef-teaser" aria-labelledby="meet-chef-title">
    <div>
      <span class="badge">About the Chef</span>
      <h2 id="meet-chef-title">A personal touch, in every bake.</h2>
      <p>Meet the maker behind BAKE BYTE and the little details that make each celebration feel like yours.</p>
    </div>
    <a class="text-link" href="about.html">Meet the chef →</a>
  </section>`;
