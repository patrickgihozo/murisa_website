# MURISA Website

Official website for the Makerere University Rwandan International Students Association (MURISA).

This is a responsive public information website for students, alumni, partners, and the wider community. It is not currently a member portal or administration system.

## Current project status

Last progress review: July 2026

| Phase | Status | Summary |
| --- | --- | --- |
| Phase 1 — Foundation | Complete | Architecture, theme, shared layout, navigation, footer, and reusable components |
| Phase 2 — Public pages | Complete | All planned public routes and typed mock content |
| Phase 3 — Production refinement | Complete | Responsive hardening, SEO infrastructure, optimized leader imagery, and accessibility improvements |
| Phase 4 — Integrations | Nearly complete | All public sections use Sanity with fallbacks; Web3Forms contact delivery is ready for its access key |

The current application passes ESLint, TypeScript checking, and the Next.js production build. All public routes and metadata routes are statically generated.

## Implemented pages

- `/` — Home: hero, association introduction, latest news, and membership call to action
- `/about` — History, vision, mission, objectives, and core values
- `/leadership` — Executive committee and founder profiles
- `/events` — Upcoming and past events
- `/gallery` — Albums and future video area
- `/news` — Announcements and publications
- `/constitution` — Constitution viewer and PDF area
- `/membership` — Benefits, eligibility, and joining instructions
- `/contact` — Contact information, map area, and frontend contact form

Events, gallery, and leadership previews were intentionally removed from Home during design refinement. Their complete content remains available through their dedicated routes.

## Completed foundation

### Architecture

- Next.js App Router with TypeScript
- Tailwind CSS 4 centralized design tokens
- Server Components by default
- Client Components limited to interactive navigation and the contact form
- Typed mock content separated from presentation components
- Turbopack constrained to the project root for reliable local builds

### Shared components

- Responsive desktop and mobile navigation
- Active-page navigation feedback with `aria-current`
- Shared header and footer
- Configurable site logo
- Container, content card, page header, and section heading primitives
- Event, news, leader, and gallery cards
- Imigongo-inspired decorative motifs and color bands

### Visual system

- Blue is the primary brand color
- Green and yellow are supporting cultural accents
- Page-specific Imigongo-inspired decorations use different positions and rotations
- Inner-page sections use the same pale-blue geometric surface as the Home news section
- Responsive logo, navigation, typography, grids, and decorative elements

### Accessibility foundation

- Semantic page landmarks and heading structure
- Skip-to-content link
- Visible keyboard focus treatment
- Mobile navigation labels and expanded state
- Decorative artwork hidden from assistive technology
- Form labels and status announcements
- Reduced-motion support

## Phase 3 deliverables

- Responsive navigation and overflow handling across breakpoints
- Local, optimized leader portraits rendered with `next/image`
- Environment-configurable production site URL through `NEXT_PUBLIC_SITE_URL`
- Canonical URLs for every public page
- Open Graph and Twitter metadata
- Generated social sharing image
- Generated `sitemap.xml`, `robots.txt`, and web manifest
- Organization structured data using JSON-LD
- Accessible custom not-found page
- Escape-key and click-to-close mobile navigation behavior
- Stronger contact-form constraints and assistive status messaging

## Content and configuration

Temporary content is intentionally kept separate so Sanity can replace it without restructuring the UI.

| Purpose | Location |
| --- | --- |
| Events, news, leaders, and gallery mock data | `src/constants/content.ts` |
| Content TypeScript interfaces | `src/types/content.ts` |
| Navigation links | `src/constants/navigation.ts` |
| Site name and replaceable logo path | `src/constants/site.ts` |
| Theme tokens and global presentation | `src/app/globals.css` |

The current logo is stored at `public/brand/murisa-logo.png`. It can be replaced while keeping the same filename, or its path can be changed once in `src/constants/site.ts`. Phase 4 can replace this local path with a CMS-managed asset URL.

## Known placeholders

The following areas are prepared in the frontend but require official content or later integrations:

- Leadership names, biographies, and profile photographs
- Confirmed event dates, venues, and event media
- Real gallery photographs and videos
- Official constitution PDF
- Constitution document viewer
- Official contact phone number
- Google Map embed
- Official social media links
- Contact-form email delivery
- Sanity-managed content and media

The contact form sends submissions through Web3Forms once `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` is configured. The destination inbox is selected when requesting the key at Web3Forms.

## Phase 3 maintenance checklist

Repeat these checks whenever content or design changes:

1. Responsive testing across mobile, tablet, laptop, and desktop widths
2. Page-specific Open Graph and social metadata
3. Canonical URL configuration
4. `robots.txt` and `sitemap.xml`
5. Organization structured data
6. Image sizing, loading, and layout-shift audit
7. Keyboard-navigation and focus-management audit
8. Color-contrast and heading-hierarchy review
9. Contact-form validation improvements
10. Accessible not-found page
11. Encoding and content-quality audit
12. Final lint, TypeScript, and production-build verification

## Hosted content status and Phase 4 scope

Sanity replaces the earlier Directus/PostgreSQL/Cloudinary plan. Its hosted content database and image pipeline require no Docker or local database. Phase 4 now includes:

- Connected Sanity project and dataset
- Simplified administrator editing interface and publishing action
- Sanity queries for every public page and collection, with safe fallbacks
- Sanity-managed logo, leaders, events, news, gallery, page copy, contact details, and constitution PDF
- Web3Forms contact delivery with success and error feedback
- Production environment configuration
- Vercel deployment

## Project structure

```text
src/
├── app/                 # Routes, metadata, root layout, and global styles
├── components/
│   ├── common/          # Shared headings and Imigongo decoration
│   ├── layout/          # Header and footer
│   ├── navigation/      # Logo and responsive navigation
│   ├── sections/        # Domain-specific cards and form
│   └── ui/              # Reusable visual primitives
├── constants/           # Site configuration and mock content
└── types/               # Shared TypeScript content contracts
```

Additional folders from the target architecture can be introduced when they have real responsibilities. Empty abstractions are avoided at this stage.

## Local development

Requirements:

- Node.js compatible with Next.js 16
- npm

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Mailing, donations, and leader details

### Configure contact-form email

1. Open `https://web3forms.com`.
2. Request an access key using the official MURISA receiving email address.
3. Open that inbox and confirm the Web3Forms verification email.
4. Add the received key to `.env.local`:

   ```text
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=the_received_key
   ```

5. In Vercel, open the MURISA project, then **Settings → Environment Variables**.
6. Add the same variable for both **Preview** and **Production**.
7. Redeploy because `NEXT_PUBLIC_` variables are included during the build.
8. Send a test message from `/contact` and confirm that it reaches the chosen inbox.

The key is used in the browser as required by Web3Forms. Never place an email password in this project.

### Configure donations

1. Open `/studio`.
2. Select **Donations**.
3. Add only receiving details verified by the MURISA finance team.
4. Add Mobile Money/bank methods or an HTTPS payment-provider link.
5. Add the donation enquiries email and usage explanation.
6. Turn on **Accept donations** only after checking every account name and number.
7. Publish. The public `/donate` page refreshes the content within approximately 60 seconds.

Without enabled and verified details, the page safely displays an enquiry message instead of payment instructions.

### Update leader academic details

Open **Leadership → Executive Committee** in Studio. Every executive profile now contains Course / programme and Year of study in addition to its position, photograph, biography, and display order. Publish each updated leader; these details then appear in the public leadership tree.

## Quality checks

Run before handing off a change:

```bash
npm run lint
npm run build
```

The production build includes TypeScript validation and static route generation.

## Technology stack

- Next.js 16.2
- React 19
- TypeScript
- Tailwind CSS 4
- ESLint
- Sanity Studio and hosted content platform
- Planned deployment: Vercel


src/
├── app/                   ✅ Routes and global layout
├── components/
│   ├── common/            ✅ Shared structural components
│   ├── layout/            ✅ Header and footer
│   ├── navigation/        ✅ Desktop/mobile navigation and logo
│   ├── sections/          ✅ Content-specific components
│   └── ui/                ✅ Reusable UI primitives
├── constants/             ✅ Navigation, site settings, mock content
└── types/     
