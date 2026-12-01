# Aliya Art — Next.js Website

Multi-page Next.js (App Router + React 19 + TypeScript) website for Aliya Art, a mehendi artist in Goa.

## Run

```bash
cd aliya-art
npm install       # only needed if node_modules is not available from the parent folder
npm run dev
```

Open `http://localhost:3000`. If that port is busy, set `PORT=3100` before the command.

## Production

```bash
npm run build
npm run start
```

## Contact details

Edit `lib/contact.ts` to change email, phone, or WhatsApp links. Current details:

- Email: tahirshaikh55578@gmail.com
- Phone / WhatsApp: +91 82757 99701
- Address: H. No. 586, Kalay, Sanguem, Goa, India

## Structure

- `app/` — routes `/`, `/about`, `/services`, `/gallery`, `/contact`
- `components/` — Header, Footer, ScrollReveal, SectionHead, PhotoGallery, Faq, BookingForm
- `lib/` — gallery data and contact details
- `public/assets/` — photos, logo, video, and SVG motifs
