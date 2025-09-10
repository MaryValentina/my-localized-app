import "./globals.css";
import type { Metadata } from "next";
import LanguageSwitcher from "../app/components/LanguageSwitcher";

export const metadata: Metadata = {
  title: "Localized Booking System",
  description: "Demo localization with i18n"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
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
