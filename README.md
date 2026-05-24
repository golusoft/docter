# Sheikhpura Children's Hospital

> Ultra-premium, modern hospital website for **Sheikhpura Children's Hospital** — a 24x7 pediatric care center in Bhojdih, Sheikhpura, Bihar.

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Shadcn UI** primitives & **Lucide** icons. Production-ready, SEO-optimized, fully responsive, and Vercel-deployable.

---

## ✨ Features

- **Premium healthcare UI** — clean white + blue + cyan palette, glass cards, soft shadows
- **Trust-focused hero** — animated headlines, emergency CTA, appointment & call buttons, trust badges, 5-star reviews
- **24x7 emergency** — sticky emergency bar, floating call & WhatsApp buttons
- **Full hospital site** — 7 routes: Home, About, Services, Doctors, Appointment, Testimonials, Contact
- **Smart parent tools** — pediatric BMI growth tracker, free vaccination reminder form
- **Animated counters**, smooth Framer Motion scroll animations, animated trust badges
- **SEO-ready** — `metadata`, OpenGraph, Twitter cards, robots.ts, sitemap.ts, `Hospital` JSON-LD schema
- **Mobile-first**, lazy image loading via `next/image`, accessible breadcrumbs

## 🧱 Tech Stack

| Area | Tech |
|---|---|
| Framework | Next.js 15.1 (App Router, RSC) |
| Language | TypeScript 5.7 |
| Styling | Tailwind CSS 3.4 + tailwindcss-animate |
| UI Primitives | Shadcn UI (Radix) — Accordion, Label, Select, Slot |
| Animation | Framer Motion 11 |
| Icons | Lucide React |
| Fonts | Inter + Plus Jakarta Sans (next/font/google) |

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm run start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (fonts, schema, Navbar/Footer/FAB)
│   ├── page.tsx            # Home
│   ├── globals.css         # Tailwind + theme + utilities
│   ├── sitemap.ts, robots.ts
│   ├── about/, services/, doctors/, appointment/, testimonials/, contact/
│   └── not-found.tsx
├── components/
│   ├── ui/                 # Shadcn primitives (button, input, card, accordion, …)
│   ├── layout/             # Navbar, Footer, EmergencyBar, FloatingWhatsApp
│   ├── home/               # Hero, ServicesGrid, EmergencySection, …
│   └── shared/             # SectionHeading, MotionFade, AnimatedCounter, PageHero
└── lib/
    ├── constants.ts        # SITE info, services, doctors, testimonials, FAQs
    ├── seo.ts              # buildMetadata + Hospital JSON-LD
    └── utils.ts            # cn()
```

## 🎨 Customizing

- **Hospital info** — edit `src/lib/constants.ts` (`SITE`, `SERVICES`, `DOCTORS`, `TESTIMONIALS`, `FAQS`).
- **Colors** — adjust `brand` / `accent` / `emergency` palettes in `tailwind.config.ts`.
- **SEO** — defaults in `src/lib/seo.ts` (`buildMetadata` + `hospitalJsonLd`). Each page also exports its own metadata.
- **Images** — uses Unsplash & RandomUser placeholders. Replace with hospital photos and add hostnames in `next.config.ts → images.remotePatterns`.

## 📞 Contact Integrations

- **Click-to-call** — `tel:` links across Hero, Navbar, Footer, Emergency, Contact
- **WhatsApp** — pre-filled `wa.me` links with friendly default messages
- **Forms** — appointment & contact forms ship with client-side success states; wire your own backend / form service (Formspree, Resend, Supabase, etc.)

## 🚢 Deploy on Vercel

1. Push this repo to GitHub.
2. Import the project in [Vercel](https://vercel.com/new).
3. Set the framework to **Next.js** (auto-detected). No env vars are required for the static site.
4. Deploy — that's it.

---

Designed for trust. Built for the children of Sheikhpura.
