# PublishSites

PublishSites is a Next.js application for creating, editing, publishing, and managing custom pages with a visual drag-and-drop editor.

It includes:
- User registration and login (NextAuth credentials)
- Protected dashboard and editor
- Visual page builder with reusable blocks
- Public page publishing via custom slugs (`/p/{slug}`)
- Form submission collection and CSV export
- Prisma ORM with SQLite by default

## Tech Stack

- Next.js 14 (App Router)
- React 18 + TypeScript
- Prisma ORM
- SQLite (default)
- NextAuth (credentials provider)
- Lucide icons
- react-rnd (free-form drag/resize editor)

## Project Structure

- `app/` - App Router pages and API routes
- `app/api/auth/[...nextauth]/route.ts` - authentication configuration
- `app/api/register/route.ts` - user registration
- `app/api/pages/route.ts` - create/list pages for logged-in user
- `app/api/pages/[pageId]/route.ts` - page CRUD actions by id
- `app/api/submissions/route.ts` - submissions list + public form submit
- `app/dashboard/` - protected dashboard pages
- `app/editor/[pageId]/` - visual editor
- `app/p/[slug]/` - public page renderer
- `prisma/schema.prisma` - database schema
- `lib/prisma.ts` - Prisma client singleton
- `middleware.ts` - route protection for dashboard/editor

## Main Features

### 1. Authentication and User Accounts

- Register with name, email, password (`/register`)
- Sign in with credentials (`/login`)
- Session-based access to dashboard/editor
- Middleware guard for private routes (`/dashboard/*`, `/editor/*`)

### 2. Page Builder

Users can:
- Create pages with custom slugs
- Edit with drag-and-drop and resize controls
- Duplicate and delete pages
- Toggle published/draft status
- Preview and share public links

Built-in block types currently include:
- `heading`
- `text`
- `image`
- `button`
- `divider`
- `card`
- `accordion`
- `alert`
- `tabs`

### 3. Public Pages and Submissions

- Published pages are available at `/p/{slug}`
- Public forms post data to `/api/submissions`
- Owners can view all collected submissions in dashboard
- CSV export is available in `Dashboard > Submissions`

## Data Model (Prisma)

The app has 3 core models:

- `User`
- `Page`
- `FormSubmission`

Relationships:
- A `User` has many `Page` records
- A `Page` has many `FormSubmission` records
- Deleting a page/user cascades related records

## Environment Variables

Create a `.env` file in the project root:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="replace_with_a_long_random_secret"
```

Notes:
- `DATABASE_URL` defaults to SQLite file database.
- `NEXTAUTH_URL` must match the app URL in each environment.
- `NEXTAUTH_SECRET` should be a strong random string in production.

## Local Development

### Prerequisites

- Node.js 18.18+ (or Node.js 20 LTS recommended)
- npm

### Setup

1. Install dependencies:

```bash
npm install
```

2. Generate Prisma client and sync schema:

```bash
npx prisma db push
```

3. Run development server:

```bash
npm run dev
```

4. Open:
- `http://localhost:3000`
- Dashboard: `http://localhost:3000/dashboard`

Optional one-shot setup on Windows:

```bat
setup.bat
```

## Build and Run (Production Mode Locally)

```bash
npm run build
npm run start
```

The `postinstall` script already runs `prisma generate`.

## API Reference

### Auth

- `POST /api/register`
  - Body: `{ name, email, password }`
  - Creates a user

- `GET|POST /api/auth/[...nextauth]`
  - NextAuth handlers

### Pages (Authenticated)

- `GET /api/pages`
  - Returns current user pages

- `POST /api/pages`
  - Body: `{ title, slug, contentJSON? }`
  - Creates page

- `GET /api/pages/{pageId}`
  - Returns one page for current user

- `PUT /api/pages/{pageId}`
  - Body can include: `{ title, contentJSON, published }`
  - Updates page fields

- `DELETE /api/pages/{pageId}`
  - Deletes page

### Submissions

- `GET /api/submissions` (authenticated)
  - Returns submissions belonging to current user's pages

- `POST /api/submissions` (public)
  - Body: `{ slug, formData }`
  - Creates submission for published page

## Deployment Guide

This project can be deployed in two common ways.

### Option A: Vercel (Recommended for Next.js)

Best for fast deployment, but do not use SQLite for production on serverless.

1. Push project to GitHub.
2. Import repository in Vercel.
3. Add environment variables:
   - `DATABASE_URL` (use hosted Postgres, not SQLite)
   - `NEXTAUTH_URL` (your Vercel domain)
   - `NEXTAUTH_SECRET`
4. Update `prisma/schema.prisma` datasource to Postgres:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

5. Run migration workflow:

```bash
npx prisma migrate deploy
```

6. Redeploy.

Why Postgres on Vercel:
- Serverless functions are ephemeral; SQLite file storage is not reliable across instances.

### Option B: Traditional Node Server (VPS/VM)

Good if you want to keep SQLite and file-based DB storage.

1. Provision server with Node.js and npm.
2. Copy project and install dependencies:

```bash
npm install
```

3. Set production `.env` values.
4. Sync Prisma schema:

```bash
npx prisma db push
```

5. Build and run:

```bash
npm run build
npm run start
```

6. Put app behind reverse proxy (Nginx/Caddy) and TLS.
7. Use a process manager (PM2/systemd) for uptime.

## Security Notes

Current auth logic stores passwords as plain text and compares directly.
Before production use, implement password hashing.

Recommended:
- `bcrypt` or `argon2` for password hashing
- Input validation (for API payloads)
- Rate limiting on auth and submission endpoints
- Audit logs for sensitive actions

## Useful Commands

```bash
npm run dev
npm run build
npm run start
npm run lint
npx prisma db push
npx prisma studio
```

## Known Considerations

- SQLite is fine for local development and small single-instance deployments.
- For cloud/serverless production, move to PostgreSQL.
- Editor state is stored in `contentJSON` as JSON text.

## License

No license file is currently included. Add one if you plan to distribute the project publicly.
