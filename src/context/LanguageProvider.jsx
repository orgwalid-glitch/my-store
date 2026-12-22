import { useCallback, useEffect, useMemo, useState } from "react";
import { LanguageContext } from "./languageContext";
import translations from "../i18n/translations";

const STORAGE_KEY = "lang";
const DEFAULT_LANG = "ar";

function getInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "ar" || saved === "en") return saved;
  } catch {
    /* التخزين غير متاح، نتجاهل الخطأ */
  }
  return DEFAULT_LANG;
}

function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang);
  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* نتجاهل الخطأ */
    }
  }, [lang, dir]);

  const t = useCallback((key) => translations[lang][key] ?? key, [lang]);

  const toggleLanguage = useCallback(() => {
    setLang((prev) => (prev === "ar" ? "en" : "ar"));
  }, []);

  const value = useMemo(
    () => ({ lang, dir, t, toggleLanguage }),
    [lang, dir, t, toggleLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export default LanguageProvider;
