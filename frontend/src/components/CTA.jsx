import './cta.css'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function CTA(){
  const { t } = useTranslation()
  return (
    <section className="cta-wrap">
      <div className="cta-inner">
        <h2>{t('cta.title')}</h2>
        <p>{t('cta.subtitle')}</p>
        <div className="cta-buttons">
          <Link className="btn primary" to="/community">{t('cta.join')}</Link>
          <Link className="btn" to="/contact">{t('cta.partner')}</Link>
        </div>
      </div>
    </section>
  )
}
