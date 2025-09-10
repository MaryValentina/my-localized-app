"use client";

import { useTranslation } from "react-i18next";
import "../app/i18n"; // ensure i18n is initialized

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <div className="text-center space-y-6">
      {/* Title */}
      <h1 className="text-3xl font-bold">{t("Home.title")}</h1>

      {/* Welcome / description */}
      <p className="text-lg text-gray-600">{t("Home.welcome")}</p>

      {/* Example booking button */}
      <button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition">
        {t("Home.book_button")}
      </button>
    </div>
  );
}
