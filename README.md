# Whitebox Robotics Website

Next.js 14 (App Router) + TypeScript + Tailwind CSS website for Whitebox Robotics.

## Setup

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Deploy

```bash
pnpm build
pnpm start
```

The project uses `output: 'standalone'` for Docker/container deployment.

## Project Structure

```
app/                    # Next.js App Router pages
  layout.tsx            # Root layout (Russian, lang="ru")
  page.tsx              # Homepage
  services/page.tsx     # Services page
  projects/
    page.tsx            # Projects index
    autotrader/         # AUTOTRADER case study
    freedom-bot/        # Freedom Bot case study
    algo-trading/       # Algo Trading Bot case study
  training/page.tsx     # Training programs
  about/page.tsx        # About page
  contact/page.tsx      # Contact form (client component)
  api/contact/route.ts  # Contact form API endpoint
  en/                   # English versions (same structure)
  kk/                   # Kazakh versions (same structure)

components/
  Header.tsx            # Sticky navigation header
  Footer.tsx            # Site footer
  Button.tsx            # Primary/secondary button variants
  SectionLabel.tsx      # Uppercase section labels
  ProjectCard.tsx       # Project case study card
  JsonLd.tsx            # JSON-LD structured data

lib/
  i18n/
    ru.ts               # Russian dictionary (default language, complete)
    en.ts               # English dictionary (stubs — see TODO: translate)
    kk.ts               # Kazakh dictionary (stubs — see TODO: translate)
  metadata.ts           # Metadata generation helper

public/
  assets/
    LOGO.png            # Black logo (for light backgrounds)
    LOGO (BLACK).png    # White logo (for dark backgrounds)
  robots.txt
  llms.txt              # LLM-friendly summary (Russian)
  llms-full.txt         # Full site content (Russian)
  en/llms.txt           # LLM-friendly summary (English stub)
  kk/llms.txt           # LLM-friendly summary (Kazakh stub)
```

## Editing Content

All Russian content is in `/lib/i18n/ru.ts`. The file is structured as a single typed object. Page components import `ru` and use the typed dictionary directly — TypeScript will catch any missing keys.

To update text, find the relevant key in `ru.ts` and edit the value.

## Adding Team Photos

Add photos at:
- `/public/assets/Олжас.png` (Olzhas Igsatov)
- `/public/assets/Берик.png` (Berik Kuzhamzharov)

Then update `/app/about/page.tsx` (and `/app/en/about/page.tsx`, `/app/kk/about/page.tsx`) to replace the initials placeholder div with a `next/image` component.

## Adding Translations

1. Open `/lib/i18n/en.ts` (or `kk.ts`)
2. Search for `TODO: translate`
3. Replace with the translated string
4. The TypeScript type `DictEn` will validate your changes against the `ru` structure

## Wiring the Contact Form

Edit `/app/api/contact/route.ts` to integrate with an email service:

```ts
// Example with Resend:
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  const data = await req.json()
  await resend.emails.send({
    from: 'noreply@whitebox-robotics.kz',
    to: 'olzhasigsatov@gmail.com',
    subject: `New contact form: ${data.name}`,
    text: JSON.stringify(data, null, 2),
  })
  return Response.json({ ok: true })
}
```

## Generating Sitemap

After deployment, run:

```bash
pnpm dlx next-sitemap
```

Or add `"postbuild": "next-sitemap"` to `package.json` scripts.

## Environment Variables

Create `.env.local` for local development:

```
RESEND_API_KEY=your_key_here   # For contact form emails
```

## Design Principles

- No gradients, no shadows, no animations except subtle CSS transitions
- Palette: white / black / accent blue (#2563EB) / surface (#F5F5F5) / border (#E5E5E5)
- Inter font via next/font/google
- Max content width: 1200px
- WCAG 2.1 AA compliant
