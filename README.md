# Local Business Site Template

Config-driven Next.js template for generating professional local business websites in minutes. Edit one file, deploy to Vercel, done.

## Quick Start

```bash
npm install
npm run dev        # Preview at localhost:3000
npm run build      # Production build
```

## Customization

**Only edit `src/config/site.ts`** — this is the only file you need to change per business.

The config drives everything: business name, services, hours, contact info, testimonials, theme, and CTA.

### Config Schema

See `src/config/business.ts` for the full TypeScript interface. Key fields:

| Field | Description |
|-------|-------------|
| `name` | Business name (displayed everywhere) |
| `tagline` | One-line description |
| `description` | Longer description for hero + SEO |
| `category` | Business type (restaurant, contractor, salon, etc.) |
| `phone`, `email`, `address` | Contact info |
| `hours` | Operating hours (key-value pairs) |
| `services[]` | Service cards with name, description, optional price |
| `testimonials[]` | Customer reviews with name, text, rating |
| `theme` | `"warm"`, `"modern"`, or `"clean"` |
| `ctaText`, `ctaLink` | Call-to-action button text and link |

### Themes

- **warm** — Earthy browns, amber accents. Good for restaurants, cafes, spas
- **modern** — Navy/blue, professional feel. Good for contractors, law offices, medical
- **clean** — Zinc/emerald, minimal. Good for any business type

### Examples

Pre-built configs in `examples/` for common business types:
- `restaurant.ts` — Farm-to-table restaurant (warm theme)
- `contractor.ts` — Roofing company (modern theme)
- `salon.ts` — Hair studio (warm theme)

To use: copy the `config` export into `src/config/site.ts`.

## Deploy

```bash
npx vercel deploy              # Preview deploy
npx vercel deploy --prod       # Production deploy
```

Each site gets its own Vercel project. Free tier supports up to 100 projects.

## For HQ Workers

When building a spec site for a business:

1. Clone this template to a new directory
2. Research the business (Google Maps, Yelp, website if any)
3. Fill in `src/config/site.ts` with real business data
4. Run `npm run build` to verify
5. Deploy with `npx vercel deploy`
6. Record the live URL for outreach

## Stack

- Next.js 16 + TypeScript
- Tailwind CSS v4
- Static export (no server needed)
- Google Maps embed (no API key)
- JSON-LD structured data for SEO
- Responsive (mobile-first)
