# Lilongwe Centre for Arts and Craft (LCAC)

React and TypeScript website for the proposed Lilongwe Centre for Arts and Craft in Mtandire Township, Lilongwe, Malawi.

The site presents the proposed institution, creative disciplines, gallery, partnerships, news and events, policies, and contact enquiry flow. LCAC is still in a pre-establishment phase; the interface clearly identifies proposed programmes and illustrative content.

## Tech stack

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Supabase JS client
- Supabase PostgreSQL and Storage
- Lucide React icons
- Motion
- Node test runner utilities, executed through `tsx`

## Features

- Client-side routes for the home, about, programmes, programme details, gallery, news, partnerships, contact, terms, and privacy pages
- Programmes and gallery content loaded from published Supabase records
- Programme and gallery filtering
- Responsive gallery lightbox
- Supabase-backed contact enquiries
- Session consent acknowledgement with policy-version tracking
- Static institutional and partnership content
- Published news and events loaded from Supabase
- Protected Supabase-authenticated administration portal for gallery, news, events and enquiries
- Subtle viewport reveals for page sections with reduced-motion support
- Responsive, accessible interface elements and a skip-to-content link

## Requirements

- Node.js 20 or newer
- npm
- A Supabase project, or the Supabase CLI for local development

## Install

```powershell
npm install
```

## Environment variables

Create a `.env.local` file in the repository root:

```dotenv
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_ANON_KEY=your_supabase_anon_key
```

`SUPABASE_URL` and `SUPABASE_ANON_KEY` are required for programmes, gallery records, contact enquiries, and consent recording. If they are missing, the app reports Supabase configuration errors and disables related submissions.

Restart Vite after changing environment variables.

## Run locally

```powershell
npm run dev
```

The development server is configured for port `3000` and is available on `0.0.0.0`.

## Build and preview

```powershell
npm run build
npm run preview
```

The production build is written to `dist/`.

## Quality checks

TypeScript:

```powershell
npm run lint
```

Utility tests:

```powershell
npm test
```

## Supabase setup

The migrations in `supabase/migrations/` create the application tables, indexes, triggers, row-level-security policies, and public storage buckets.

The consent-access migration pair is intentionally additive:

- `20261211123000_create_site_visit_consents.sql` creates the table and its initial public insert-only access policy.
- `20261211124500_configure_site_visit_consent_access.sql` re-applies RLS, column grants, and the policy so an existing table can be repaired safely.

Do not remove or rewrite already-applied Supabase migrations. For a new local database, both migrations are expected to run in timestamp order.

Start local Supabase:

```powershell
supabase start
```

Apply migrations to a linked or local project:

```powershell
supabase db reset
```

For a hosted project:

```powershell
supabase link --project-ref your-project-ref
supabase db push
```

Public read access is granted only for published programmes, published gallery items, and published news events. Public insert access is intentionally limited to contact enquiries and visitor-consent records.

The administration migration creates `admin_users` and database-level administrator policies. It does not create administrator accounts. Create a user in Supabase Auth, then manually add the matching `auth.users.id` to `public.admin_users` with `role = 'admin'`.

### Database tables

- `programmes`: proposed creative disciplines
- `gallery_items`: published gallery and concept artwork
- `news_events`: news and event records
- `contact_enquiries`: contact-form submissions
- `site_visit_consents`: anonymous session consent acknowledgements
- `admin_users`: manually authorised Supabase Auth administrators

### Storage buckets

- `programme-images`
- `gallery-images`
- `event-news-images`

Each bucket is public and limited to 10 MB per file. Allowed image MIME types include JPEG, PNG, WebP, AVIF, GIF, and SVG.

Seed and migration files may contain project-specific image URLs. Review those values before deploying to a different Supabase project.

## Application structure

```text
src/
  App.tsx                 Application shell and route rendering
  main.tsx                React entry point
  components/             Reusable interface components
  pages/                  Route-level page components
  data/                   Static institutional, partnership, news, and navigation data
  hooks/                  Supabase loading hooks
  lib/                   Supabase and data-fetch helpers
  types/                  Shared TypeScript types
  utils/                 Router, filtering, and validation helpers

public/
  hero/                   Public hero and programme photographs

supabase/
  config.toml             Local Supabase configuration
  migrations/             Database, RLS, storage, and seed migrations
```

## Routes

| Route | Page |
| --- | --- |
| `/` or `/home` | Home |
| `/about` or `/about-us` | About |
| `/programmes` | Programme listing |
| `/programmes/:slug` | Programme detail |
| `/gallery` | Gallery |
| `/news` or `/news-and-events` | News and events |
| `/partnerships` | Partnerships |
| `/contact` | Contact and enquiry form |
| `/terms` or `/terms-of-use` | Terms of use |
| `/privacy` or `/privacy-policy` | Privacy policy |

The router uses browser history and is compatible with direct navigation only when the hosting platform rewrites unknown paths to `index.html`.

## Deployment

1. Set `SUPABASE_URL` and `SUPABASE_ANON_KEY` as build-time environment variables.
2. Link and migrate the production Supabase project.
3. Verify the storage buckets and public image paths.
4. Run `npm run lint` and `npm run build`.
5. Deploy `dist/`.
6. Configure the host to serve `index.html` for application routes.

Do not put a Supabase service-role key or any server-only secret in a Vite environment variable. The browser build should use only the anon key with row-level-security policies.
