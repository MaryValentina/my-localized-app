"use client";

import Image from "next/image";
import i18n from "../i18n";
import { useEffect, useState } from "react";

const languages = [
  { code: "en", name: "English", flag: "/flags/en.png" },
  { code: "de", name: "Deutsch", flag: "/flags/de.png" },
  { code: "fr", name: "Français", flag: "/flags/fr.png" },
  { code: "fi", name: "Suomi", flag: "/flags/fi.png" },
];

export default function LanguageSwitcher() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="flex gap-4 items-center">
        {languages.map((lang) => (
          <div
            key={lang.code}
            className="flex items-center gap-2 opacity-70"
            suppressHydrationWarning
          >
            <div
              className="w-6 h-6 bg-gray-200 rounded-full"
              suppressHydrationWarning
            ></div>
            <span className="text-sm" suppressHydrationWarning>
              {lang.code.toUpperCase()}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex gap-4 items-center">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => i18n.changeLanguage(lang.code)}
          className="flex items-center gap-2 hover:opacity-70 transition"
          suppressHydrationWarning
        >
          <Image
            src={lang.flag}
            alt={lang.name}
            width={24}
            height={24}
            suppressHydrationWarning
          />
          <span className="text-sm" suppressHydrationWarning>
            {lang.code.toUpperCase()}
          </span>
        </button>
      ))}
    </div>
  );
}
