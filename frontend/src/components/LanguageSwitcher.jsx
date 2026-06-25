import { useTranslation } from 'react-i18next'
import './language-switcher.css'

const langs = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'kn', label: 'ಕನ್ನಡ' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'te', label: 'తెలుగు' },
]

export default function LanguageSwitcher(){
  const { i18n, t } = useTranslation()
  const cur = i18n.resolvedLanguage || i18n.language || 'en'
  return (
    <div className="lang">
      <label>{t('lang.label')}:</label>
      <select value={cur} onChange={(e)=> i18n.changeLanguage(e.target.value)}>
        {langs.map(l => (
          <option key={l.code} value={l.code}>{l.label}</option>
        ))}
      </select>
    </div>
  )
}
