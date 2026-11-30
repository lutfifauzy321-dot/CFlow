"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import {
  LANGUAGES,
  TRANSLATIONS,
  type LanguageCode,
  type Translations,
} from "@/lib/i18n/translations";

type LanguageContextValue = {
  language: LanguageCode;
  locale: string;
  setLanguage: (code: LanguageCode) => void;
  t: Translations;
};

const LanguageContext = createContext<LanguageContextValue>({
  language: "id",
  locale: LANGUAGES.id.locale,
  setLanguage: () => {},
  t: TRANSLATIONS.id,
});

export function LanguageProvider({
  initialLanguage,
  children,
}: {
  initialLanguage: LanguageCode;
  children: ReactNode;
}) {
  const [language, setLanguageState] = useState<LanguageCode>(initialLanguage);

  const setLanguage = useCallback((code: LanguageCode) => {
    setLanguageState(code);
  }, []);

  return (
    <LanguageContext.Provider
      value={{
        language,
        locale: LANGUAGES[language].locale,
        setLanguage,
        t: TRANSLATIONS[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
