import { useEffect, useState } from 'react'
import './pages.css'

export default function Innovations(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  // Real-time monitoring state
  const [coords, setCoords] = useState(null)
  const [weather, setWeather] = useState(null)
  const [soil, setSoil] = useState(null)
  const [monitorError, setMonitorError] = useState('')
  const [updatedAt, setUpdatedAt] = useState('')

  useEffect(() => {
    let cancelled = false
    async function load(){
      try {
        setLoading(true)
        const res = await fetch('/api/innovations')
        if(!res.ok) throw new Error(`HTTP ${res.status}`)
        const json = await res.json()
        if(!cancelled) setItems(json)
      } catch (e) {
        if(!cancelled) setError(String(e.message || e))
      } finally {
        if(!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  // Get user geolocation once
  useEffect(() => {
    if (!('geolocation' in navigator)) {
      setMonitorError('Geolocation is not supported by this browser')
      return
    }
    const id = navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords
        setCoords({ latitude, longitude })
      },
      (err) => {
        setMonitorError(err.message || 'Failed to get location')
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    )
    return () => { if (typeof id === 'number') navigator.geolocation.clearWatch(id) }
  }, [])

  // Fetch real-time weather and soil data from Open-Meteo (no API key required)
  useEffect(() => {
    if (!coords) return
    let timer
    let aborted = false

    async function fetchMonitor() {
      try {
        const { latitude, longitude } = coords
        const url = `/api/monitor?lat=${latitude}&lon=${longitude}`
        const res = await fetch(url)
        if (!res.ok) throw new Error(`Monitor API HTTP ${res.status}`)
        const data = await res.json()
        if (aborted) return

        setWeather({
          temperature: data.temperature,
          humidity: data.humidity,
          precipitation: data.precipitation,
          wind: data.wind,
          precipProb: data.precipProb,
        })
        setSoil({ moisture: data.soil?.moisture, temperature: data.soil?.temperature })
        setUpdatedAt(new Date().toLocaleTimeString())
        setMonitorError('')
      } catch (e) {
        setMonitorError(String(e.message || e))
      }
    }

    fetchMonitor()
    // Refresh every 5 minutes
    timer = setInterval(fetchMonitor, 5 * 60 * 1000)
    return () => { aborted = true; if (timer) clearInterval(timer) }
  }, [coords])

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
            const humidity = weather?.humidity
            const precipProb = weather?.precipProb
            let status = 'Analyzing…'
            let tip = ''
            if (moisture != null && humidity != null) {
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
            return (
              <>
                <div className="meta">Status: {status}</div>
                {tip && <div className="meta">Tip: {tip}</div>}
              </>
            )
          })()}
        </article>
      </div>
      <div className="meta" style={{marginTop: 8}}>Last updated: {updatedAt || '—'}</div>

      <h2 style={{marginTop: 24}}>Student Innovations</h2>
      {loading && <p>Loading...</p>}
      {error && <p style={{color:'crimson'}}>Failed to load: {error}</p>}
      <div className="cards">
        {items.map(item => (
          <article className="card" key={item.id}>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <div className="meta">Domain: {item.domain} · State: {item.state}</div>
          </article>
        ))}
      </div>
    </div>
  )
}
