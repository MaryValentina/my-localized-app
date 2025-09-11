import { ReactNode } from "react";
import LanguageSwitcher from "../components/LanguageSwitcher"; // relative path
import "../../i18n"; // relative path to initialize i18n

export default function LocaleLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <header className="flex justify-between items-center p-6 bg-white shadow-md">
          <h1 className="text-xl font-bold">🌍 Booking System</h1>
          <LanguageSwitcher />
        </header>
        <main className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-md">
          {children}
        </main>
      </body>
    </html>
  );
}
