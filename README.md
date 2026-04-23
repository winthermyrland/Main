# winther.cloud

Personal landing page. Dark React site with pixel-snow background, typewriter name, shimmery tagline, social icons with brand-color glow, and a skills marquee.

## Stack

Vite 6 · React 19 · TypeScript · Tailwind CSS v4 · `react-icons`. Deployed as a static site behind Caddy on Hetzner.

## Develop

```sh
npm install
npm run dev          # http://localhost:5173
npm run build        # type-check + emit dist/
npm run preview      # serve dist/
```

Node 20+ recommended.

## Content

Edit files in `src/data/`:

| File          | What                                                      |
| ------------- | --------------------------------------------------------- |
| `profile.ts`  | Name, typed-name variants, tagline, photo URL.            |
| `socials.ts`  | Label, URL, icon component, brand hex (used as hover glow). |
| `skills.ts`   | Strings shown in the marquee.                             |

Drop a local photo at `public/profile.jpg` and flip `profile.photoSrc` to `/profile.jpg` (and update the preload in `index.html`).

## Accessibility

- Every animation (pixel snow, typewriter, shimmer, marquee, glow) has a static fallback under `prefers-reduced-motion`.
- Social icons are 44 × 44 px with `aria-label`.
- Focus ring is always visible.
- All image alt text and meta are in `src/data/profile.ts` and `index.html`.

## Deploy (pending — server and secrets are tomorrow's job)

The workflow `.github/workflows/deploy.yml` is parked on `workflow_dispatch:` only so the first push does not fail. When the Hetzner host is up:

1. Provision Ubuntu + Caddy. Copy `Caddyfile` to `/etc/caddy/Caddyfile` and reload. Create a `deploy` user owning `/srv/winther.cloud`.
2. In repo Settings → Secrets, add:
   - `DEPLOY_SSH_KEY` — private key for `deploy`
   - `DEPLOY_HOST` — IP or `winther.cloud`
   - `DEPLOY_USER` — `deploy`
3. Uncomment the `push:` trigger in `deploy.yml`.
4. Push to `Main`; the workflow builds and rsyncs `dist/` to `/srv/winther.cloud/`.

DNS: `A` records for `winther.cloud` and `www.winther.cloud` → Hetzner IP. Caddy will auto-provision Let's Encrypt on first request.
