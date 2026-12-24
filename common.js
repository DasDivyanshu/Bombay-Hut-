const $ = id => document.getElementById(id);
const tel = "tel:+91" + SHOP.phone;
const wa = "https://wa.me/" + SHOP.whatsapp + "?text=" + encodeURIComponent("Hi " + SHOP.name + ", I want to order:");
const safe = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const btn = (href, label, secondary=false) => `<a class="btn${secondary?" secondary":""}" href="${safe(href)}" target="_blank" rel="noopener noreferrer">${safe(label)}</a>`;
const page = document.body.dataset.page;
document.querySelector("header").innerHTML = `<h1>${safe(SHOP.name)}</h1><p>${safe(SHOP.tagline)}</p><nav>` +
  [["index","Home"],["menu","Menu"],["pay","Pay"],["contact","Contact"]]
  .map(([f,t]) => `<a href="${f}.html"${f===page?' aria-current="page"':''}>${t}</a>`).join("") + "</nav>";
const socials = [];
if (SHOP.youtube) socials.push(`<a href="${safe(SHOP.youtube)}" target="_blank" rel="noopener noreferrer">YouTube</a>`);
if (SHOP.instagram) socials.push(`<a href="${safe(SHOP.instagram)}" target="_blank" rel="noopener noreferrer">Instagram</a>`);
document.querySelector("footer").innerHTML = `${socials.join(" · ")}<br>${safe(SHOP.name)}${SHOP.fssai ? " · FSSAI " + safe(SHOP.fssai) : ""}`;
const card = ([name,price,unit,picture]) => `<details class="dish"><summary class="item">${picture ? `<img src="img/${safe(picture)}.jpg" alt="${safe(name)}">` : '<span class="ph" aria-hidden="true">☕</span>'}<b>${safe(name)}<em>Tap for details</em></b><span class="price">₹${safe(price)}<small>${safe(unit)}</small></span></summary><p>${safe(ABOUT[name] || "")}</p></details>`;
