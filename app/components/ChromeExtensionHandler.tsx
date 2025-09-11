"use client";

import { useEffect } from "react";

export default function ChromeExtensionHandler() {
  useEffect(() => {
    // Only run in Chrome
    if (
      /Chrome/.test(navigator.userAgent) &&
      /Google Inc/.test(navigator.vendor)
    ) {
      // Remove fdprocessedid attributes that extensions add
      const cleanExtensionAttributes = () => {
        document.querySelectorAll("[fdprocessedid]").forEach((el) => {
          el.removeAttribute("fdprocessedid");
        });
      };

      // Run initially and after a short delay
      cleanExtensionAttributes();
      setTimeout(cleanExtensionAttributes, 100);
      setTimeout(cleanExtensionAttributes, 500);
    }
  }, []);

  return null;
}
