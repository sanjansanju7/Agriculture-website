import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import enRaw from '../locales/en.json?raw'

const en = JSON.parse(enRaw)

// Force English only
const lng = 'en'

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
    },
    lng,
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  })

export default i18n
