# ProBooking (Next.js + i18next + Prisma)

This app demonstrates a localized booking UI with a simple backend API using Next.js 15, React 19, Tailwind CSS 4, i18next, and Prisma (PostgreSQL).

---

## Features

- Multi-language support with `i18next` (English `en`, German `de`, French `fr`, Finnish `fi`)
- Booking form with date, time slot, optional message
- Backend API: `POST /api/book` (create booking), `GET /api/book` (list bookings)
- Prisma + PostgreSQL data layer
- Responsive styling with Tailwind CSS 4

---

## Project Structure

```
/app
  /api/book/route.ts        # Booking API (POST/GET)
  /components               # UI components
  /i18n                     # i18next init
  /locales                  # Translation JSON files (en, de, fr, fi)
  /[locale]/page.tsx        # Localized page
  /[locale]/layout.tsx      # Localized layout
  layout.tsx                # Root layout
  globals.css
/prisma
  schema.prisma             # Prisma schema (Booking model)
/lib/prisma.ts              # Prisma client singleton
/types/booking.ts           # Shared types for the API
```

---

## Getting Started

1. Install dependencies

```bash
yarn install
# or
npm install
```

2. Configure environment

- Create an `.env` file in the project root with your PostgreSQL connection string:

```env
# Format: postgres://USER:PASSWORD@HOST:PORT/DATABASE?schema=public
DATABASE_URL="postgres://postgres:postgres@localhost:5432/probooking?schema=public"
```

3. Set up the database with Prisma

```bash
npx prisma migrate dev --name init
# Optionally generate client explicitly
npx prisma generate
```

4. Run the development server

```bash
yarn dev
# or
npm run dev
```

Open `http://localhost:3000`.

---

## API

- `POST /api/book`
  - Body: `{ name: string, email: string, date: string (YYYY-MM-DD), time: string, message?: string }`
  - Response: `{ success: true, booking: { ... } }` on success; `{ error: string }` on error
- `GET /api/book`
  - Returns a list of bookings ordered by date ascending

Implementation notes:

- Basic validation is performed (required fields and simple email regex)
- Dates are stored as `DateTime`. Consider normalizing timezone handling for production

---

## Localization

- Translation files are in `app/locales/<lang>.json` (`en`, `de`, `fr`, `fi`)
- Components use `react-i18next`
- A `LanguageSwitcher` is provided; consider syncing URL locale (`/[locale]`) with i18n state for SEO and UX

---

## Prisma Model

The `Booking` model is defined in `prisma/schema.prisma`:

```
model Booking {
  id        String   @id @default(cuid())
  name      String
  email     String
  date      DateTime
  time      String
  message   String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

---

## Scripts

- `yarn dev` / `npm run dev` — Start Next.js dev server
- `yarn build` / `npm run build` — Build
- `yarn start` / `npm run start` — Start production server
- `yarn lint` / `npm run lint` — Run ESLint

---

## Deployment

- Provide `DATABASE_URL` in the environment
- Run `prisma migrate deploy` for production migrations
- Deploy to your platform (e.g., Vercel). Ensure Prisma connection pooling or Accelerate if needed

---

## Notes

- Ensure your Postgres instance is running and accessible
- For robust validation and rate-limiting, consider adding Zod and a limiter
