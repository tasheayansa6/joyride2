import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { languages, t, type Lang, type TranslationKey } from './translations'

type Ctx = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: TranslationKey) => string
  languages: typeof languages
}

const LanguageContext = createContext<Ctx | null>(null)

const STORAGE_KEY = 'joy-ride-lang'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as Lang | null
    if (saved && languages.some((l) => l.code === saved)) return saved
    return 'en'
  })

  const setLang = (next: Lang) => {
    setLangState(next)
    localStorage.setItem(STORAGE_KEY, next)
  }

  useEffect(() => {
    document.documentElement.lang = lang === 'om' ? 'om' : lang
  }, [lang])

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: (key: TranslationKey) => t(key, lang),
      languages,
    }),
    [lang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLang() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLang must be used within LanguageProvider')
  return ctx
}
