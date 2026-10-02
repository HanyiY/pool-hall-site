# Pool hall site

Files: `index.html` (page), `config.json` (all text, prices, hours, photos).

## Edit
Open `config.json` and change the text. Put photos in an `images/` folder and list them:
`"photos": ["images/1.jpg", "images/2.jpg"]`
Also update the `<title>` and `<meta name="description">` in `index.html` once.

## Preview locally
`python3 -m http.server` in this folder, then open http://localhost:8000

## Deploy (owner's accounts)
1. Push this folder to a GitHub repo.
2. Vercel or Cloudflare Pages: import the repo. No build command, output directory is the repo root.
3. Add the custom domain in the dashboard, then put the URL in Google Business Profile.
