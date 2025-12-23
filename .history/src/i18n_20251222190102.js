import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import {tranlation.json} from ".locales/ar/translation.json"
// Vos traductions
const resources = {
  en: {
    translation: {
      "hello world": "Hello World",
      welcome: "Welcome",
      hello: "Hello",
    },
  },
  fr: {
    translation: {
      "hello world": "Bonjour le monde",
      welcome: "Bienvenue",
      hello: "Bonjour",
    },
  },
  ar: {
    translation: arTranslation, // Utilise votre fichier JSON arabe
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "ar", // Langue par défaut (arabe)
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
