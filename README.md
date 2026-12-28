# Infer website

Run: `npm install`, then `npm run dev`.

**Assets** (already in `public/`): `logo.png` (wordmark cut from your circular logo; swap in an SVG if you have one).

**Edit content** in `lib/content.ts`: products (a new entry gets its own page and menu item), team and links.

**Deploy on Amplify:** push to GitHub, then in Amplify choose Create new app, connect the repo and branch, and deploy. `amplify.yml` is picked up from the repo root. Platform should be static (Web), output folder `out`. Add your domain under Hosting, Custom domains.

After your first `npm install`, commit `package-lock.json` and change `npm install` to `npm ci` in `amplify.yml`.
