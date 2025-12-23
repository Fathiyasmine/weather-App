import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Vos traductions
const resources = {
  en: {
    translation: {
      welcome: "Welcome",
      hello: "Hello",
      "hello world": "اهلا بالعالم",
    },
  },
  fr: {
    translation: {
      welcome: "Bienvenue",
      hello: "Bonjour",
    },
  },
};

i18n
  .use(initReactI18next) // Passe i18n à react-i18next
  .init({
    resources,
    lng: "fr", // Langue par défaut
    fallbackLng: "en", // Langue de secours
    interpolation: {
      escapeValue: false, // React échappe déjà les valeurs
    },
  });

export default i18n;
