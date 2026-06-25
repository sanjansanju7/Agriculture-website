import { useState } from 'react'
import data from '../data/schemes'
import './pages.css'

export default function Schemes(){
  const [query, setQuery] = useState('')

  const g = (text) => `https://www.google.com/search?q=${encodeURIComponent(text)}`

  return (
    <div className="container">
      <h2>Government Schemes & Grants</h2>

      <div className="search-row">
        <input
          type="text"
          placeholder="Search schemes or loans..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {(
          <div className="links">
            <a className="btn-link" href={g(query || 'agriculture loan India')} target="_blank" rel="noopener noreferrer">Google</a>
            <a className="btn-link" href={g('agriculture loan')} target="_blank" rel="noopener noreferrer">Agri Loans</a>
            <a className="btn-link" href={g('Kisan Credit Card')} target="_blank" rel="noopener noreferrer">KCC</a>
            <a className="btn-link" href={g('PM Kisan scheme')} target="_blank" rel="noopener noreferrer">PM‑Kisan</a>
            <a className="btn-link" href={g('NABARD subsidy schemes')} target="_blank" rel="noopener noreferrer">NABARD</a>
            <a className="btn-link" href={g('farm machinery subsidy India')} target="_blank" rel="noopener noreferrer">Machinery Subsidy</a>
          </div>
        )}
      </div>

      <div className="cards">
        {data.map(x => (
          <article className="card" key={x.id}>
            <h3>{x.name}</h3>
            <p>{x.summary}</p>
            <div className="meta">Agency: {x.agency}</div>
            <div className="links" style={{marginTop: 8}}>
              <a className="btn-link" href={g(x.name)} target="_blank" rel="noopener noreferrer">Google</a>
              <a className="btn-link" href={g(x.name + ' apply online')} target="_blank" rel="noopener noreferrer">Apply</a>
              <a className="btn-link" href={g(x.name + ' eligibility')} target="_blank" rel="noopener noreferrer">Eligibility</a>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
