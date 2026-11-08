import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import en from './locales/en.json'
import hi from './locales/hi.json'
import mr from './locales/mr.json'
import gu from './locales/gu.json'
import bn from './locales/bn.json'
import pa from './locales/pa.json'
import ta from './locales/ta.json'
import te from './locales/te.json'
import kn from './locales/kn.json'
import ml from './locales/ml.json'

export const LANGUAGE_STORAGE_KEY = 'shubhsadi_language_v1'

export const supportedLanguages = [
  { code: 'en', name: 'English', native: 'English', script: 'Latin' },
  { code: 'hi', name: 'Hindi', native: 'हिंदी', script: 'Devanagari' },
  { code: 'mr', name: 'Marathi', native: 'मराठी', script: 'Devanagari' },
  { code: 'gu', name: 'Gujarati', native: 'ગુજરાતી', script: 'Gujarati' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', script: 'Bengali' },
  { code: 'pa', name: 'Punjabi', native: 'ਪੰਜਾਬੀ', script: 'Gurmukhi' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்', script: 'Tamil' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు', script: 'Telugu' },
  { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', script: 'Kannada' },
  { code: 'ml', name: 'Malayalam', native: 'മലയാളം', script: 'Malayalam' },
]

export function getSavedLanguage() {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
    if (saved && supportedLanguages.some((l) => l.code === saved)) {
      return saved
    }
  } catch {
    // Ignore localStorage errors
  }
  return 'en'
}

export function applyLanguage(code) {
  const validCode = supportedLanguages.some((l) => l.code === code) ? code : 'en'
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, validCode)
  } catch {
    // Ignore localStorage quota errors
  }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = validCode
  }
  return validCode
}

const initialLang = getSavedLanguage()
applyLanguage(initialLang)

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    hi: { translation: hi },
    mr: { translation: mr },
    gu: { translation: gu },
    bn: { translation: bn },
    pa: { translation: pa },
    ta: { translation: ta },
    te: { translation: te },
    kn: { translation: kn },
    ml: { translation: ml },
  },
  lng: initialLang,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false, // React already escapes values
  },
  react: {
    useSuspense: false, // No async loading flicker
  },
})

export default i18n

