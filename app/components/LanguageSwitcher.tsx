"use client";

import Image from "next/image";
import i18n from "../i18n";

const languages = [
  { code: "en", name: "English", flag: "/flags/en.png" },
  { code: "de", name: "Deutsch", flag: "/flags/de.png" },
  { code: "fr", name: "Français", flag: "/flags/fr.png" },
  { code: "fi", name: "Suomi", flag: "/flags/fi.png" }
];

export default function LanguageSwitcher() {
  return (
    <div className="flex gap-4 items-center">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => i18n.changeLanguage(lang.code)}
          className="flex items-center gap-2 hover:opacity-70 transition"
        >
          <Image
            src={lang.flag}
            alt={lang.name}
            width={24}
            height={24}
            className="rounded-sm"
          />
          <span className="text-sm">{lang.code.toUpperCase()}</span>
        </button>
      ))}
    </div>
  );
}
