export type SiteLanguage = 'zh' | 'en'

const storageKey = 'profile-language'

export function getSavedLanguage(): SiteLanguage {
  if (typeof window === 'undefined') return 'zh'
  return window.localStorage.getItem(storageKey) === 'en' ? 'en' : 'zh'
}

export function applySavedLanguage(lang: SiteLanguage) {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
  window.localStorage.setItem(storageKey, lang)
}
