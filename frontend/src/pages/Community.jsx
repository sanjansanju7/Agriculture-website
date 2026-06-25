import './pages.css'

import { useCallback } from 'react'

export default function Community(){
  const inviteUrl = 'https://chat.whatsapp.com/CeCUIxytHrQEFuhhqlwppU?mode=ems_wa_t'

  const openWhatsapp = useCallback(() => {
    // Navigate to the official invite URL. On systems with WhatsApp installed,
    // the browser will prompt to open the WhatsApp application.
    window.location.href = inviteUrl
  }, [])

  return (
    <div className="container">
      <h2>Community</h2>
      <div className="cards">
        <article className="card">
          <h3>Join our WhatsApp Community</h3>
          <p>Tap below to open WhatsApp and join the community group.</p>
          <div className="links" style={{ marginTop: 8 }}>
            <a className="btn-link" href={inviteUrl} target="_blank" rel="noopener noreferrer" onClick={openWhatsapp}>
              Open in WhatsApp
            </a>
          </div>
        </article>
      </div>
    </div>
  )
}
