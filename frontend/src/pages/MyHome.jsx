import { useTranslation } from 'react-i18next'
import './pages.css'

export default function MyHome(){
  const { t } = useTranslation()
  const user = { name: 'Guest', village: 'Bettahalli', state: 'KA' }
  const links = [
    { to: '/innovations', label: t('nav.innovations') },
    { to: '/marketplace', label: t('nav.marketplace') },
    { to: '/training', label: t('nav.training') },
  ]
  const recent = [
    { id: 1, title: 'Soil Health Scanner' },
    { id: 2, title: 'Drip Irrigation Kit' },
  ]
  return (
    <div className="container">
      <h2>{t('myhome.welcome', { name: user.name })}</h2>
      <p>{t('myhome.subtitle')}</p>

      <h3>{t('myhome.quick_links')}</h3>
      <div className="cards">
        {links.map(x => (
          <article key={x.to} className="card"><a href={x.to}>{x.label}</a></article>
        ))}
      </div>

      <h3 style={{marginTop:16}}>{t('myhome.recent')}</h3>
      <ul className="list">
        {recent.map(r => <li key={r.id}>{r.title}</li>)}
      </ul>
    </div>
  )
}
