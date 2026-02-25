import { MenuItem, Select } from "@mui/material";

import { useLanguageStore } from "@/stores/i18n.store";

export function LanguageSwitcher() {
  const { lang, setLang } = useLanguageStore();

  return (
    <Select
      value={lang}
      size="small"
      onChange={(e) => setLang(e.target.value as "pt" | "en")}
    >
      <MenuItem value="pt">🇧🇷 PT</MenuItem>
      <MenuItem value="en">🇺🇸 EN</MenuItem>
    </Select>
  );
}
