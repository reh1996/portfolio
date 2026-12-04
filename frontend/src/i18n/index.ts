import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import en from "./en.json";
import de from "./de.json";

if (!i18n.isInitialized) {
  const instance = i18n.use(initReactI18next);
  // The browser language detector only makes sense client-side;
  // during SSR we render the English default.
  if (typeof window !== "undefined") {
    instance.use(LanguageDetector);
  }
  void instance.init({
    resources: {
      en: { translation: en },
      de: { translation: de },
    },
    lng: typeof window === "undefined" ? "en" : undefined,
    fallbackLng: "en",
    supportedLngs: ["en", "de"],
    interpolation: { escapeValue: false },
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
  });
}

export default i18n;
