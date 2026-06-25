import './pages.css'

export default function Contact(){
  const gmailCompose = (to) =>
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent('Farmer Support Request')}`

  const both = 'agricomm.kar@nic.in,agridir@kar.nic.in'

  return (
    <div className="container">
      <h2>Helpline & Support</h2>
      <div className="cards">
        <article className="card">
          <h3>24x7 Helpline Numbers</h3>
          <div className="meta">Reach out for agriculture-related assistance.</div>
          <div className="links" style={{marginTop: 8}}>
            <a className="btn-link" href="tel:18001801551">Call 18001801551</a>
            <a className="btn-link" href="tel:18004253553">Call 18004253553</a>
          </div>
        </article>
        <article className="card">
          <h3>Email Support</h3>
          <div className="meta">Write to official helplines. Opens Gmail compose.</div>
          <div className="links" style={{marginTop: 8}}>
            <a className="btn-link" href={gmailCompose('agricomm.kar@nic.in')} target="_blank" rel="noopener noreferrer">Email agricomm.kar@nic.in</a>
            <a className="btn-link" href={gmailCompose('agridir@kar.nic.in')} target="_blank" rel="noopener noreferrer">Email agridir@kar.nic.in</a>
            <a className="btn-link" href={gmailCompose(both)} target="_blank" rel="noopener noreferrer">Email both</a>
          </div>
        </article>
      </div>
    </div>
  )
}
