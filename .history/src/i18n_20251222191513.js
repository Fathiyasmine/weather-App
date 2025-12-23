import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import Backend from "i18next-http-backend";

i18n
  // Charge les traductions via HTTP (locales/en/translation.json, etc.)
  .use(Backend)
  // Détecte automatiquement la langue du navigateur
  .use(LanguageDetector)
  // Passe i18n à react-i18next
  .use(initReactI18next)
  // Initialise i18next
  .init({
    fallbackLng: "en", // Langue de secours
    debug: true, // Active les logs en mode développement

    interpolation: {
      escapeValue: false, // React échappe déjà les valeurs
    },

    backend: {
      // Chemin vers vos fichiers de traduction
      loadPath: "/locales/{{lng}}/{{ns}}.json",
    },

    detection: {
      // Ordre de détection de la langue
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
  });

export default i18n;
