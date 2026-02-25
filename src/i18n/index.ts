import i18n from "i18next";

import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import pt from "./locales/pt.json";

import { useLanguageStore } from "@/stores/i18n.store";

const lang = useLanguageStore.getState().lang;

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    pt: { translation: pt },
  },
  lng: lang || "pt",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export default i18n;
