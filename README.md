# QMENU Monorepo

QMENU is a Turborepo-powered QR menu SaaS that pairs a Next.js 14 frontend with a NestJS REST API, shared packages, and Dockerized infrastructure. The platform covers restaurant onboarding, admin management, loyalty, and a lightweight CDN for menu assets.

## Repository structure
- `apps/frontend`: Next.js 14 App Router UI with admin pages, onboarding flow, and menu components.
- `apps/backend`: NestJS REST API exposing auth, restaurant, category, product, review, loyalty, spin, CDN, and onboarding routes with Prisma ORM.
- `packages/ui`: Shared UI primitives.
- `packages/utils`: Shared utilities including loyalty XP/tier helpers.
- `packages/types`: Shared TypeScript contracts.
- `docker`: PM2 configuration for production backend hosting.
- `docker-compose.yml`: Development stack with PostgreSQL, Redis, backend, and frontend services.

## Getting started
1. Install dependencies
   ```bash
   npm install
   ```
2. Create environment files from the templates and fill values
   ```bash
   cp .env.example apps/backend/.env
   cp .env.example apps/frontend/.env
   ```
3. Set up the database
   ```bash
   cd apps/backend
   npx prisma migrate dev --name init
   npx prisma db seed
   ```
4. Run development servers from the monorepo root
   ```bash
   npm run dev
   ```

## Docker usage
For a containerized setup:
```bash
docker-compose up --build
```
This starts Postgres, Redis, the NestJS API, and the Next.js frontend. Update environment variables in `.env.example` before building.

## Previewing production builds
To run the production builds locally (useful for a manual “preview” before deployment):

```bash
# From the repo root
npm run build          # builds all apps and packages
npm run preview        # starts Next.js ("next start") and NestJS API in parallel
```

* Frontend runs on the port defined by `NEXT_PUBLIC_PORT` (defaults to 3000) using the built assets.
* Backend runs on the port defined by `PORT` (defaults to 3001) with Swagger enabled.
* Ensure your `.env` files are present for both apps before starting the preview.

## Key endpoints
- `POST /api/auth/login`, `POST /api/auth/register`, `POST /api/auth/guest`
- `GET/POST/PUT /api/restaurants`
- `GET/POST/PUT/DELETE /api/categories`
- `GET/POST/PUT/DELETE /api/products`
- `GET/POST /api/reviews`
- `GET/POST /api/loyalty`
- `POST /api/spin`, `GET /api/rewards/user`
- `POST /api/upload/image`, `GET /api/cdn/:restaurantId/:image`
- `POST /api/onboarding/start`, `POST /api/onboarding/step`

## Seed data
The Prisma seed loads **Alemdar Restaurant (Sultanahmet)** with Turkish, English, and Russian languages to mirror the demo showcased in the frontend.

## Scripts
Common monorepo commands:
- `npm run dev` – run frontend and backend in parallel via Turborepo.
- `npm run build` – build all workspaces.
- `npm run lint` – lint all workspaces.
- Backend: `npm run start:dev` inside `apps/backend` for API watch mode.

## Publishing to GitHub
If you want to publish this repository under your own GitHub account (for example `metinkoca7777-beep/QRMenu`), you can do so
with the following steps after authenticating with GitHub:

1. Create the repository on GitHub (keep it empty—no README or `.gitignore`).
2. Add the remote and push the current branch (replace the URL with your repo):
   ```bash
   git remote add origin git@github.com:metinkoca7777-beep/QRMenu.git
   git push -u origin work
   ```
3. If you prefer HTTPS instead of SSH:
   ```bash
   git remote add origin https://github.com/metinkoca7777-beep/QRMenu.git
   git push -u origin work
   ```
4. If you need to rename the branch to `main` before pushing:
   ```bash
   git branch -M main
   git push -u origin main
   ```
These commands will upload the full monorepo history to your GitHub repository so it is accessible to collaborators.

