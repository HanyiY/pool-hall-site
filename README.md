# Pool hall site

Five pages: `index.html` (Home), `about.html`, `membership.html`, `food.html`, `gallery.html`.
Shared files: `style.css` (look), `main.js` (nav, 中/EN toggle, page rendering), `config.js` (all content).

## Edit content
Open `config.js` and change the text. Text in both languages looks like `{ zh: "中文", en: "English" }`.
Leave a field as `""` to hide it (for example, a social link).

## Photos
Resize photos to about 1600px wide before adding them (Drive originals are often 5–10 MB). Put them in:

| File / folder | Used on | List it in `config.js` under |
|---|---|---|
| `images/hero.jpg` | Home background | `heroImage` |
| `images/wechat-qr.png` | Home, WeChat QR code | `wechat.qr` |
| `images/certs/` | About Us, certificates | `about.certs` |
| `images/food/` | Food, menu images and dish photos | `menuImages`, `food[].items[].img` |
| `images/gallery/` | Gallery, events, tournaments, opening | `gallery` (use `group` to make headings) |

## Preview locally
Double-click `index.html`, or run `python3 -m http.server` in this folder and open http://localhost:8000

## Deploy
1. Push to GitHub (`git add -A && git commit -m "..." && git push`).
2. Vercel or Cloudflare Pages: import the repo. No build command; the output directory is the repo root.
3. Add the custom domain in the dashboard, then put the URL in Google Business Profile.
