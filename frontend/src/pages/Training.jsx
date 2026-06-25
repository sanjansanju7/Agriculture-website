import { useEffect, useState } from 'react'
import data from '../data/training'
import './pages.css'

export default function Training(){
  // Real-time monitoring state (reuses backend /api/monitor)
  const [coords, setCoords] = useState(null)
  const [weather, setWeather] = useState(null)
  const [soil, setSoil] = useState(null)
  const [monitorError, setMonitorError] = useState('')
  const [updatedAt, setUpdatedAt] = useState('')

  // Acquire geolocation
  useEffect(() => {
    if (!('geolocation' in navigator)) {
      setMonitorError('Geolocation is not supported by this browser')
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords
        setCoords({ latitude, longitude })
      },
      (err) => setMonitorError(err.message || 'Failed to get location'),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    )
  }, [])

  // Fetch consolidated monitor data from backend
  useEffect(() => {
    if (!coords) return
    let cancelled = false
    let timer
    async function pull(){
      try{
        const res = await fetch(`/api/monitor?lat=${coords.latitude}&lon=${coords.longitude}`)
        if(!res.ok) throw new Error(`Monitor API HTTP ${res.status}`)
        const j = await res.json()
        if (cancelled) return
        setWeather({
          temperature: j.temperature,
          humidity: j.humidity,
          precipitation: j.precipitation,
          wind: j.wind,
          precipProb: j.precipProb,
        })
        setSoil({ moisture: j.soil?.moisture, temperature: j.soil?.temperature })
        setUpdatedAt(new Date().toLocaleTimeString())
        setMonitorError('')
      }catch(e){
        setMonitorError(String(e.message || e))
      }
    }
    pull()
    timer = setInterval(pull, 5 * 60 * 1000)
    return () => { cancelled = true; if (timer) clearInterval(timer) }
  }, [coords])

  const sources = [
    { id: 'icar', name: 'ICAR', url: 'https://icar.org.in/', summary: 'Best practices for crops, soils, and climate-resilient agriculture.' },
    { id: 'moafw', name: 'Ministry of Agriculture & Farmers Welfare (GoI)', url: 'https://agricoop.gov.in/', summary: 'Schemes, advisories, and extension services for farmers.' },
    { id: 'fssai', name: 'FSSAI', url: 'https://www.fssai.gov.in/', summary: 'Food safety, hygiene, nutrition guidelines, and training (FoSTaC).' },
    { id: 'nabard', name: 'NABARD', url: 'https://www.nabard.org/', summary: 'Financing, subsidies, and training for agri-value chains.' },
  ]

  return (
    <div className="container">
      <h2>Real-Time Farm Monitor</h2>
      {monitorError && <p style={{color:'crimson'}}>Monitor error: {monitorError}</p>}
      <div className="cards">
        <article className="card">
          <h3>Weather Now</h3>
          {weather ? (
            <>
              <div className="meta">Temperature: {Math.round(weather.temperature)}°C</div>
              <div className="meta">Humidity: {Math.round(weather.humidity)}%</div>
              <div className="meta">Wind: {Math.round(weather.wind)} km/h</div>
              <div className="meta">Precipitation: {weather.precipitation ?? 0} mm · Chance: {weather.precipProb ?? 0}%</div>
            </>
          ) : (
            <p>Fetching weather near you…</p>
          )}
        </article>
        <article className="card">
          <h3>Soil Health</h3>
          {soil ? (
            <>
              <div className="meta">Top-layer Moisture: {soil.moisture != null ? `${(soil.moisture*100).toFixed(0)}%` : '—'}</div>
              <div className="meta">Soil Temperature: {soil.temperature != null ? `${Math.round(soil.temperature)}°C` : '—'}</div>
            </>
          ) : (
            <p>Fetching soil data…</p>
          )}
        </article>
        <article className="card">
          <h3>Crop Conditions</h3>
          {(() => {
            const moisture = soil?.moisture
            const precipProb = weather?.precipProb
            let status = 'Analyzing…'
            let tip = ''
            if (moisture != null) {
              if (moisture < 0.15 && (precipProb ?? 0) < 40) {
                status = 'Dry risk'
                tip = 'Irrigation recommended within 24 hours.'
              } else if (moisture > 0.35 || (precipProb ?? 0) > 70) {
                status = 'Excess moisture risk'
                tip = 'Ensure drainage; monitor for fungal diseases.'
              } else {
                status = 'Optimal range'
                tip = 'Conditions look good. Continue routine monitoring.'
              }
            }
            return (<>
              <div className="meta">Status: {status}</div>
              {tip && <div className="meta">Tip: {tip}</div>}
            </>)
          })()}
        </article>
      </div>
      <div className="meta" style={{marginTop: 8}}>Last updated: {updatedAt || '—'}</div>

      <h2 style={{marginTop: 24}}>Training & Capacity Building</h2>
      <ul className="list">
        {data.map(x => (
          <li key={x.id}>
            <strong>{x.title}</strong>
            <div className="meta">Mode: {x.mode} · Duration: {x.duration}</div>
          </li>
        ))}
      </ul>

      <h2 style={{marginTop: 24}}>Actionable Resources</h2>
      <div className="cards">
        {sources.map(s => (
          <article className="card" key={s.id}>
            <h3>{s.name}</h3>
            <p>{s.summary}</p>
            <div className="links">
              <a className="btn-link" href={s.url} target="_blank" rel="noopener noreferrer">Open</a>
              <a className="btn-link" href={`https://www.google.com/search?q=${encodeURIComponent(s.name + ' farmer training resources')}`} target="_blank" rel="noopener noreferrer">Google</a>
            </div>
          </article>
        ))}
      </div>

      <h2 style={{marginTop: 24}}>Reduce Waste · Support Nutrition</h2>
      <div className="cards">
        <article className="card">
          <h3>Post-harvest Handling</h3>
          <div className="meta">From: ICAR, MoA&FW</div>
          <p>Harvest during cool hours, avoid mechanical damage, pre-cool, sort and grade to reduce spoilage.</p>
        </article>
        <article className="card">
          <h3>Safe Storage</h3>
          <div className="meta">From: FSSAI</div>
          <p>Keep grains dry and off the floor; follow hygiene for ready-to-eat items to prevent contamination.</p>
        </article>
        <article className="card">
          <h3>Value Addition</h3>
          <div className="meta">From: NABARD</div>
          <p>Simple processing (drying, pickling, milling) increases shelf life and marketability in rural supply chains.</p>
        </article>
      </div>
    </div>
  )
}
