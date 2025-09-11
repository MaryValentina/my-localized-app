"use client";

import { useTranslation } from "react-i18next";
import "../../i18n";
import UserForm from "../components/UserForm";

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <div className="text-center space-y-6">
      <h1 className="text-3xl font-bold">{t("Home.title")}</h1>
      <p className="text-lg text-gray-600">{t("Home.welcome")}</p>
      <button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition">
        {t("Home.book_button")}
      </button>

      {/* User Form */}
      <UserForm />
    </div>
  );
}
