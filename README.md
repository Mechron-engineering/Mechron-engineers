# Mechron Engineers — Corporate Website

Official corporate website for **Mechron Engineers** (`https://mechronengineers.com`).

## Technology Stack

- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19 & TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Animation & Smooth Scrolling:** Framer Motion & Lenis
- **Icons:** Lucide React
- **Image Optimization:** Sharp + local WebP assets in `public/images/`

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

For a production build:

```bash
npm run build
npm run start
```

## Contact Form Backend Wiring

The contact enquiry form (`/contact`) validates all fields and optional attachment metadata, then posts to `POST /api/contact`.

- If `CONTACT_WEBHOOK_URL` is configured in `.env.local`, `/api/contact` forwards validated enquiries to that endpoint.
- When `CONTACT_WEBHOOK_URL` is not configured, `/api/contact` responds transparently with `503` (`backendConfigured: false`) so the UI never falsely claims an email was sent, offering a direct `mailto:` handoff and copy-to-clipboard summary instead.

## Photography Sources

See [ATTRIBUTIONS.md](./ATTRIBUTIONS.md) for the complete list of free-to-use image sources, URLs, and licenses.
