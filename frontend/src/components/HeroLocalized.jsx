import './hero.css'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function HeroLocalized(){
  const { t } = useTranslation()
  return (
    <section className="hero">
      <div className="hero-inner">
        <h1>{t('hero.title')}</h1>
        <p>{t('hero.subtitle')}</p>
        <div className="cta">
          <Link className="btn primary" to="/innovations">{t('hero.cta_innovations')}</Link>
          <Link className="btn" to="/marketplace">{t('hero.cta_marketplace')}</Link>
        </div>
      </div>
    </section>
  )
}
