import { Link, NavLink } from 'react-router-dom'
import './navbar.css'
import '../i18n/index.js'
import { useTranslation } from 'react-i18next'

export default function Navbar() {
  const { t } = useTranslation()
  return (
    <header className="nav-wrapper">
      <div className="nav-container">
        <Link to="/" className="brand">
          <span className="brand-mark">🚜</span>
          <span>{t('brand')}</span>
        </Link>
        <nav className="nav-links">
          <NavLink to="/" end>{t('nav.home')}</NavLink>
          <NavLink to="/innovations">{t('nav.innovations')}</NavLink>
          <NavLink to="/marketplace">{t('nav.marketplace')}</NavLink>
          <NavLink to="/training">{t('nav.training')}</NavLink>
          {/* Open WhatsApp community directly */}
          <a
            href="https://chat.whatsapp.com/CeCUIxytHrQEFuhhqlwppU?mode=ems_wa_t"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('nav.community')}
          </a>
          <NavLink to="/schemes">{t('nav.schemes')}</NavLink>
          <NavLink to="/contact">{t('nav.contact')}</NavLink>
          <NavLink to="/?my=1">{t('nav.my_home')}</NavLink>
        </nav>
      </div>
    </header>
  )
}


