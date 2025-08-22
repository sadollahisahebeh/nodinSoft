import { createI18n } from 'vue-i18n'
import fa from '../src/locales/fa.json'
import en from '../src/locales/en.json'
export const i18n = createI18n({
  legacy: false,
  locale: localStorage.getItem('lang') || 'fa',
  fallbackLocale: 'en',
  globalInjection:true,
  messages: {
    fa,
    en
  }
})