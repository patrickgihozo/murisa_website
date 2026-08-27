# Phase 4 — Sanity CMS integration

The project uses Sanity's hosted free plan instead of self-hosted Directus. This removes the need for Docker, a local PostgreSQL server, and separate initial image hosting.

## Current status

Completed:

- Official Sanity packages installed
- Embedded Studio route at `/studio`
- Hosted Sanity client and image URL builder
- Environment variable template
- Schemas for site settings, pages, leaders, events, news, gallery albums, and contact details
- Existing mock content preserved as a safe frontend fallback
- Simplified task-based website editor and reliable Publish now action
- All nine public pages connected to Sanity
- Website settings, leadership, events, news, gallery, contact details, and constitution PDF connected
- Responsive founder cards with no fixed founder limit
- Embedded Makerere University map
- Web3Forms contact-form integration

Waiting before deployment:

- Enter and publish official MURISA content
- Request the Web3Forms access key for the chosen destination inbox
- Add production environment variables in Vercel
- Add the production website domain to Sanity CORS origins

## One-time Sanity setup

1. Create a free account and project at `https://sanity.io/manage`.
2. Use `production` as the dataset name and keep the dataset public. Website content is public, while Studio editing still requires authentication.
3. Copy `.env.example` to `.env.local`.
4. Replace `your_project_id` with the ID shown in the Sanity project dashboard.
5. Add `http://localhost:3000` to the project's CORS origins. Enable credentials because Studio is embedded on that origin.
6. Run `npm run dev`.
7. Open `http://localhost:3000/studio` and sign in.

## Environment variables

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2026-07-19
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

These values identify a public content dataset and are safe to expose to the frontend. Never add write tokens to `NEXT_PUBLIC_*` variables.

## Founders

Open **Leadership → Founders** and create one document per founder. Founders only require a name, optional biography, photo, and display order; they do not have executive positions. Executive roles are managed separately under **Leadership → Executive Committee**. Founder cards use a responsive grid and support any number of records. Publish each record through **... → Publish now**.

## Editing and deleting content

Sanity provides the complete CRUD workflow:

1. **Create:** open the relevant section and click the `+` button.
2. **Read:** select any record in the list to view its saved content.
3. **Update:** edit its fields; Sanity saves a draft automatically. Use **... → Publish now** to make the update public.
4. **Delete:** open the record, select the top **...** menu, choose **Delete**, and confirm.

Editing a published record creates a draft while the previous public version remains visible. Publishing replaces that public version. Use **Unpublish** to remove content from the website without deleting its editing history.

## Gallery albums

Create an album under **Photo gallery**, upload any number of photographs, and drag them into the desired order. Photo descriptions are optional. Selecting an album on the public Gallery page opens a full-screen viewer. Visitors can use Previous/Next, the arrow keys, and Escape.

## Map

The Contact page embeds Makerere University, Kampala by default and does not require a Google Maps API key. The optional Google Maps URL in **Contact information** controls the external **Open in Google Maps** button.

## Contact-form email delivery

1. Open `https://web3forms.com/` and enter the email address that should receive website messages.
2. Verify that inbox and copy the access key received by email.
3. Add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=the_received_key` to `.env.local`.
4. Restart `npm run dev` and submit a test message from `/contact`.
5. Add the same variable to Vercel for Production and Preview before deployment.
6. After the production domain is known, enable Web3Forms domain restriction for that domain to reduce abuse.

The access key identifies the verified destination inbox and is intended for browser-side forms. Do not place Sanity write tokens or unrelated private credentials in a `NEXT_PUBLIC_*` variable.

## Content migration order

1. Site settings and contact details
2. Leadership profiles and official photos
3. Events
4. News
5. Gallery albums and images
6. About, membership, constitution, and home content

Pages should keep their local mock fallback until their Sanity query and error handling have been verified.

## Deployment

The Next.js website and embedded Studio deploy together to Vercel. Configure the Sanity variables and `NEXT_PUBLIC_SITE_URL` for Preview and Production. Add the Vercel preview and production domains to Sanity's CORS settings.

Sanity hosts the content database and image assets. There is no database server to install or maintain in this repository.
