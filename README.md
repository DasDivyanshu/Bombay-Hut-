# Bombay Hut Website

A lightweight, responsive static website for Bombay Hut. Built with plain HTML, CSS and JavaScript; no build step, framework, or server is required.

## Pages
- `index.html` — home page and featured dishes
- `menu.html` — menu with expandable dish descriptions
- `pay.html` — UPI information (currently shows the fallback message until UPI details are supplied)
- `contact.html` — phone, address, directions and social links

## Update business details
Edit `data.js`. Keep the JavaScript object syntax, quotes and commas intact. Leave unknown values as empty strings. Do not publish private payment or contact details without the business owner's permission.

## Deploy to Cloudflare Pages
1. Connect this repository in Cloudflare Pages.
2. Set Framework preset to `None`.
3. Leave Build command empty.
4. Set Build output directory to `/` (repository root).
5. Deploy. Cloudflare will provide a `*.pages.dev` address.

No build command is needed; the site is served directly from the repository root.
