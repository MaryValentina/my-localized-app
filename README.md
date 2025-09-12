# My Localized App (Next.js + i18next + Prisma + PostgreSQL)

A modern, multilingual booking application built with Next.js 15, React 19, Tailwind CSS 4, i18next, and Prisma with PostgreSQL. Features a responsive UI with multi-language support and a robust backend API.

---

## ✨ Features

- 🌍 **Multi-language Support** - i18next with 4 languages (English, German, French, Finnish)
- 📅 **Booking System** - Complete booking form with date, time, and message fields
- 🔧 **RESTful API** - Full CRUD operations for bookings
- 🗄️ **PostgreSQL Database** - Robust data persistence with Prisma ORM
- 🎨 **Modern UI** - Responsive design with Tailwind CSS 4
- ⚡ **Next.js 15** - Latest App Router with React 19
- 🔒 **Data Validation** - Email format validation and required field checks
- 📱 **Mobile Responsive** - Optimized for all device sizes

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

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL 12+
- npm or yarn

### Installation

1. **Clone and install dependencies**

```bash
git clone <your-repo-url>
cd my-localized-app
npm install
```

2. **Set up PostgreSQL database**

Make sure PostgreSQL is running on your system, then create a database:

```sql
CREATE DATABASE booking_db;
```

3. **Configure environment variables**

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://postgres:20001211@localhost:5432/booking_db"
```

> **Note**: Update the connection string with your PostgreSQL credentials

4. **Initialize the database**

```bash
# Generate Prisma client
npx prisma generate

# Create and apply a migration (development)
npx prisma migrate dev --name init

# (Optional) Seed the database with sample data
node scripts/seed.js
```

5. **Start the development server**

```bash
npm run dev
```

Visit `http://localhost:3000` to see the application! 🎉

---

## 🔌 API Reference

### Endpoints

#### `POST /api/book`

Create a new booking

**Request Body:**

```json
{
  "name": "string (required)",
  "email": "string (required, valid email format)",
  "date": "string (required, YYYY-MM-DD format)",
  "time": "string (required)",
  "message": "string (optional)"
}
```

**Response:**

```json
{
  "success": true,
  "booking": {
    "id": "string",
    "name": "string",
    "email": "string",
    "date": "DateTime",
    "time": "string",
    "message": "string",
    "createdAt": "DateTime",
    "updatedAt": "DateTime"
  }
}
```

**Error Response:**

```json
{
  "error": "Missing required fields" | "Invalid email format" | "Internal server error"
}
```

#### `GET /api/book`

Retrieve all bookings

**Response:**

```json
[
  {
    "id": "string",
    "name": "string",
    "email": "string",
    "date": "DateTime",
    "time": "string",
    "message": "string",
    "createdAt": "DateTime",
    "updatedAt": "DateTime"
  }
]
```

### Validation Rules

- ✅ **Required fields**: `name`, `email`, `date`, `time`
- ✅ **Email format**: Must be valid email address
- ✅ **Date format**: YYYY-MM-DD
- ✅ **Error handling**: Comprehensive error responses with appropriate HTTP status codes

---

## 🌍 Localization

The application supports 4 languages with full i18next integration:

- 🇺🇸 **English** (`en`) - Default language
- 🇩🇪 **German** (`de`) - Deutsch
- 🇫🇷 **French** (`fr`) - Français
- 🇫🇮 **Finnish** (`fi`) - Suomi

### Translation Files

- Located in `app/locales/` directory
- JSON format for easy editing
- Automatic language detection
- URL-based locale routing (`/[locale]`)

### Language Switching

- Interactive `LanguageSwitcher` component
- Persistent language selection
- SEO-friendly URL structure
- Responsive flag icons

---

## 🔁 Middleware and Routing

- The app uses locale-based routing via `app/middleware.ts`.
- API routes are excluded from locale redirects. Requests to `/api/*` bypass middleware.
- If you add new API routes, ensure they start with `/api/` so they are not redirected to `/{locale}/api/*`.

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

## 📜 Available Scripts

| Command         | Description                              |
| --------------- | ---------------------------------------- |
| `npm run dev`   | Start development server with hot reload |
| `npm run build` | Build production-ready application       |
| `npm run start` | Start production server                  |
| `npm run lint`  | Run ESLint for code quality checks       |

### Database Scripts

| Command                  | Description                       |
| ------------------------ | --------------------------------- |
| `npx prisma generate`    | Generate Prisma client            |
| `npx prisma migrate dev` | Create/apply dev migration        |
| `npx prisma studio`      | Open Prisma Studio (database GUI) |
| `node scripts/seed.js`   | Seed database with sample data    |

---

## 🚀 Deployment

### Environment Setup

1. Set `DATABASE_URL` environment variable
2. Run production migrations: `npx prisma migrate deploy`
3. Build the application: `npm run build`

### Recommended Platforms

- **Vercel** - Zero-config deployment with automatic builds
- **Railway** - Full-stack deployment with PostgreSQL
- **Heroku** - Easy deployment with add-on PostgreSQL
- **DigitalOcean App Platform** - Scalable hosting solution

### Production Considerations

- 🔒 Use environment variables for sensitive data
- 🗄️ Set up connection pooling for PostgreSQL
- 📊 Consider Prisma Accelerate for query caching
- 🛡️ Implement rate limiting and CORS policies
- 📈 Add monitoring and logging

---

## 🛠️ Tech Stack

| Technology       | Version | Purpose                         |
| ---------------- | ------- | ------------------------------- |
| **Next.js**      | 15.5.2  | React framework with App Router |
| **React**        | 19.1.0  | UI library                      |
| **TypeScript**   | 5.9.2   | Type safety                     |
| **Tailwind CSS** | 4.1.13  | Styling framework               |
| **Prisma**       | 6.16.0  | Database ORM                    |
| **PostgreSQL**   | 17.6    | Database                        |
| **i18next**      | 25.5.2  | Internationalization            |

---

## 📝 Development Notes

- ✅ **Database**: PostgreSQL with Prisma ORM
- ✅ **Validation**: Email format and required field validation
- ✅ **Error Handling**: Comprehensive error responses
- ✅ **Type Safety**: Full TypeScript implementation
- ✅ **Responsive**: Mobile-first design approach
- 🔄 **Future Enhancements**: Consider adding Zod for schema validation, rate limiting, and user authentication
