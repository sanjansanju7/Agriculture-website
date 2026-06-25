import { useState, useEffect } from 'react'
import './pages.css'

export default function Marketplace(){
  const [query, setQuery] = useState('')
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [location, setLocation] = useState('')
  // Agriculture live prices (Google)
  const [agriItem, setAgriItem] = useState('Tomato')
  const [agriLocation, setAgriLocation] = useState('')
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent('agriculture market near ' + (location || ''))}&output=embed`
  const linksFor = (text) => ({
    google: `https://www.google.com/search?q=${encodeURIComponent(text + ' price')}`,
    amazon: `https://www.amazon.in/s?k=${encodeURIComponent(text)}`,
    flipkart: `https://www.flipkart.com/search?q=${encodeURIComponent(text)}`,
    jiomart: `https://www.jiomart.com/catalogsearch/result?q=${encodeURIComponent(text)}`,
  })
  const googleMandiLink = (item, place = '') => {
    const q = `${item} mandi price today ${place}`.trim()
    return `https://www.google.com/search?q=${encodeURIComponent(q)}`
  }
  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      try {
        setLoading(true)
        setError(null)
        const res = await fetch('/api/marketplace', { signal: controller.signal })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const json = await res.json()
        setItems(json)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Failed to load')
        }
      } finally {
        setLoading(false)
      }
    }
    load()
    return () => controller.abort()
  }, [])
  return (
    <div className="container">
     <h2>Marketplace</h2>
     <div className="search-row">
       <input
        type="text"
        placeholder="Search any item to compare prices..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
       {query && (
        <div className="links">
          <a className="btn-link" href={linksFor(query).google} target="_blank" rel="noopener noreferrer">Google</a>
          <a className="btn-link" href={linksFor(query).amazon} target="_blank" rel="noopener noreferrer">Amazon</a>
          <a className="btn-link" href={linksFor(query).flipkart} target="_blank" rel="noopener noreferrer">Flipkart</a>
          <a className="btn-link" href={linksFor(query).jiomart} target="_blank" rel="noopener noreferrer">JioMart</a>
        </div>
      )}
    </div>
    {/* Agriculture Live Prices via Google */}
    <div className="live-prices">
      <h3>Agriculture Live Prices</h3>
      <div className="live-controls">
        <label>
          Item:
          <select value={agriItem} onChange={(e) => setAgriItem(e.target.value)}>
            <option>Tomato</option>
            <option>Onion</option>
            <option>Potato</option>
            <option>Wheat</option>
            <option>Rice</option>
            <option>Maize</option>
            <option>Soybean</option>
            <option>Groundnut</option>
            <option>Turmeric</option>
            <option>Chilli</option>
            <option>Cotton</option>
          </select>
        </label>
        <input
          type="text"
          placeholder="Optional: location (e.g., Bengaluru)"
          value={agriLocation}
          onChange={(e) => setAgriLocation(e.target.value)}
        />
        <a className="btn-link" href={googleMandiLink(agriItem, agriLocation)} target="_blank" rel="noopener noreferrer">
          View live price on Google
        </a>
      </div>
    </div>
    <div className="map-section">
      <h3>Market Finder</h3>
      <div className="map-controls">
        <input
          type="text"
          placeholder="Enter your village/town/city"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <a
          className="btn-link"
          href={`https://www.google.com/maps/search/${encodeURIComponent('agriculture market near ' + (location || ''))}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in Google Maps
        </a>
      </div>
      <iframe
        className="map-frame"
        src={mapSrc}
        loading="lazy"
        allowFullScreen
        title="Market Finder Map"
      ></iframe>
    </div>
    {loading ? (
      <div>Loading...</div>
    ) : error ? (
      <div className="error">Error: {error}</div>
    ) : (
      <div className="cards">
        {items.map(p => (
          <article className="card" key={p.id}>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            {typeof p.price !== 'undefined' && (
              <div className="meta">Price: ₹{Number(p.price).toLocaleString()}</div>
            )}
            <div className="links">
              <a className="btn-link" href={linksFor(p.name).google} target="_blank" rel="noopener noreferrer">Google</a>
              <a className="btn-link" href={linksFor(p.name).amazon} target="_blank" rel="noopener noreferrer">Amazon</a>
              <a className="btn-link" href={linksFor(p.name).flipkart} target="_blank" rel="noopener noreferrer">Flipkart</a>
              <a className="btn-link" href={linksFor(p.name).jiomart} target="_blank" rel="noopener noreferrer">JioMart</a>
              <a className="btn-link" href={googleMandiLink(p.name)} target="_blank" rel="noopener noreferrer">Live price on Google</a>
            </div>
          </article>
        ))}
      </div>
    )}
   </div>
 )
}

