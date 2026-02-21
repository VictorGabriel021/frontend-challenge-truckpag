import { create } from "zustand";

import { persist } from "zustand/middleware";

import i18n from "@/i18n";

type Language = "pt" | "en";

interface LanguageState {
  lang: Language;
  setLang: (lang: Language) => void;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      lang: "pt",

      setLang: (lang) => {
        i18n.changeLanguage(lang);
        set({ lang });
      },
    }),
    {
      name: "i18n-storage",
    },
  ),
);
