# ProBooking Frontend

This is the **frontend** of the ProBooking system built with **Next.js**, **React**, **Tailwind CSS**, and **i18next** for localization.
It allows users to select a date and time slot, fill in their details, and submit a booking form.

> **Note:** The backend API `/api/book` is not implemented yet. The form currently handles user input dynamically but does not send real bookings. Backend integration is required.

---

## Features

* Multi-language support with `i18next` (English, German, French, Spanish)
* Dynamic user input handling
* Date and time slot selection
* Optional message field
* Loading state for submission
* Success message after form submission
* Responsive design with Tailwind CSS

---

## Project Structure

```
/app
  /components
    ChromeFormFix.tsx
    UserForm.tsx
  /locales
    en.json
    de.json
    fr.json
    es.json
  /page.tsx
```

* `UserForm.tsx` — Main booking form component
* `ChromeFormFix.tsx` — Wrapper to fix Chrome autofill issues
* `/locales` — JSON files for translations

---

## Setup Instructions

1. **Clone the repository**

```bash
git clone <repository-url>
cd <repository-folder>
```

2. **Install dependencies**

```bash
yarn install
# or
npm install
```

3. **Run the development server**

```bash
yarn dev
# or
npm run dev
```

4. **Open in browser**

```
http://localhost:3000
```

---

## Localization

* Translation files are located in `app/locales/<lang>.json`.
* To add or edit languages, update the JSON files and ensure the `next.config.js` includes them:

```js
module.exports = {
  i18n: {
    locales: ['en', 'de', 'fr', 'es'],
    defaultLocale: 'en',
  },
};
```

* Success messages, labels, and placeholders are dynamically translated using `t('key')`.

---

## Styling

* Tailwind CSS is used for all styling.
* Responsive design ensures the form works on mobile, tablet, and desktop.

---

## Notes for Backend Integration

* Current form submits via:

```ts
fetch('/api/book', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, email, date, time, message }),
});
```

* Backend endpoint `/api/book` must return:

```json
{
  "success": true,
  "message": "Buchung erfolgreich für {{name}} am {{date}}!"
}
```

* Once backend is ready, the form will display localized booking confirmation messages dynamically.

---

## Linting & Formatting

* Run lint:

```bash
yarn lint
# or
npm run lint
```

* Run prettier:

```bash
yarn format
# or
npm run format
```

---

## Deployment on Vercel

1. Push code to GitHub or Git provider.
2. Go to [Vercel](https://vercel.com/) → New Project → Import repo.
3. Vercel detects Next.js automatically.
4. Click **Deploy**.
5. Live URL: `https://<project-name>.vercel.app`

> Backend API must be deployed or connected for full booking functionality.

---

## License

MIT License
