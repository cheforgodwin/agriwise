import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import en from './locales/en.js'
import fr from './locales/fr.js'

const translations = { en, fr }
const LanguageContext = createContext(null)

/**
 * Selects the saved account locale or falls back to the browser locale.
 * @returns {'en' | 'fr'}
 */
function getStoredLanguage() {
  const savedLanguage = window.localStorage.getItem('agriwiseLanguage')
  if (savedLanguage === 'en' || savedLanguage === 'fr') return savedLanguage

  const savedUser = window.localStorage.getItem('agriwiseUser')
  if (savedUser) {
    try {
      const user = JSON.parse(savedUser)
      const preferredLanguage = user && typeof user === 'object'
        ? user.preferredLanguage
        : undefined
      if (preferredLanguage === 'en' || preferredLanguage === 'fr') return preferredLanguage
    } catch (error) {
      if (!(error instanceof SyntaxError)) throw error
    }
  }

  return window.navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en'
}

/**
 * Looks up a translated string and falls back to English when needed.
 * @param {'en' | 'fr'} language
 * @param {string} key
 * @returns {string}
 */
function lookupMessage(language, key) {
  const segments = key.split('.')

  for (const locale of [translations[language], en]) {
    let message = locale
    for (const segment of segments) message = message?.[segment]
    if (typeof message === 'string') return message
  }

  return key
}

/**
 * Provides the selected locale and translation lookup to the application.
 * @param {{children: import('react').ReactNode}} props
 * @returns {import('react').ReactElement}
 */
export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getStoredLanguage)

  const setLanguage = useCallback((nextLanguage) => {
    if (nextLanguage !== 'en' && nextLanguage !== 'fr') {
      throw new RangeError(`Unsupported language: ${nextLanguage}`)
    }
    setLanguageState(nextLanguage)
  }, [])

  const t = useCallback((key) => lookupMessage(language, key), [language])

  useEffect(() => {
    window.localStorage.setItem('agriwiseLanguage', language)
    document.documentElement.lang = language
  }, [language])

  const value = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

/**
 * Reads the current language and translation helper.
 * @returns {{language: 'en' | 'fr', setLanguage: (language: 'en' | 'fr') => void, t: (key: string) => string}
 */
export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within LanguageProvider')
  return context
}
