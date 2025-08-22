import { createApp, ref, watch } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import { fa } from 'vuetify/iconsets/fa'
import '@mdi/font/css/materialdesignicons.css'

import { i18n } from './i18n'

const currentLocale = ref(i18n.global.locale.value)

const vuetify = createVuetify({
  components,
  directives,
  locale: {
    rtl: { fa: true },  
    locale: currentLocale,     
  },
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi, fa },
  },
  theme: {
    defaultTheme: localStorage.getItem('theme') || 'light',
    themes: {
      light: {
        dark: false,
        colors: {
          background: '#ffffff',
          surface: '#ffffff',
          primary: '#1976D2',
          secondary: '#424242',
          error: '#FF5252',
        },
      },
      dark: {
        dark: true,
        colors: {
          background: '#121212',
          surface: '#1E1E1E',
          primary: '#BB86FC',
          secondary: '#03DAC6',
          error: '#CF6679',
        },
      },
    },
  },
})

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(vuetify)
app.use(i18n)
app.mount('#app')

watch(
  () => i18n.global.locale.value,
  (newLocale) => {
    currentLocale.value = newLocale   

    const html = document.querySelector('html')
    if (newLocale === 'fa') {
      html?.setAttribute('dir', 'rtl')
      html?.setAttribute('lang', 'fa')
    } else {
      html?.setAttribute('dir', 'ltr')
      html?.setAttribute('lang', 'en')
    }
  },
  { immediate: true }
)