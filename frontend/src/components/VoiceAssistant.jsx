import { useEffect, useMemo, useRef, useState } from 'react'

// Simple AI-like voice assistant using browser SpeechRecognition and SpeechSynthesis
// - Click mic to start/stop listening
// - Speaks back a short response
// - For some queries, it will call your backend APIs (/api/marketplace, /api/marketplace/search)
// - Graceful fallbacks if speech APIs are unavailable
export default function VoiceAssistant() {
  const SpeechRecognition = useMemo(() => {
    return (
      window.SpeechRecognition ||
      window.webkitSpeechRecognition ||
      null
    )
  }, [])
  const synth = useMemo(() => window.speechSynthesis, [])

  const [listening, setListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const recRef = useRef(null)

  useEffect(() => {
    if (!SpeechRecognition) return
    const rec = new SpeechRecognition()
    rec.continuous = false
    rec.lang = 'en-IN'
    rec.interimResults = false
    rec.maxAlternatives = 1

    rec.onresult = (e) => {
      const text = e.results?.[0]?.[0]?.transcript || ''
      setTranscript(text)
      setListening(false)
      handleQuery(text)
    }
    rec.onerror = () => {
      setListening(false)
      setError('Could not capture voice. Please try again or type your query.')
    }
    rec.onend = () => setListening(false)

    recRef.current = rec
  }, [SpeechRecognition])

  function speak(text) {
    try {
      if (!synth) return
      const utter = new SpeechSynthesisUtterance(text)
      utter.lang = 'en-IN'
      synth.cancel()
      synth.speak(utter)
    } catch (_) {
      // ignore
    }
  }

  function toggleListening() {
    setError('')
    if (!recRef.current) {
      setError('Voice recognition not supported in this browser.')
      return
    }
    if (listening) {
      try { recRef.current.stop() } catch (_) {}
      setListening(false)
    } else {
      setTranscript('')
      setResponse('')
      setListening(true)
      try { recRef.current.start() } catch (e) {
        setListening(false)
        setError('Unable to start microphone. Check permissions and try again.')
      }
    }
  }

  async function handleQuery(raw) {
    const q = (raw || transcript || '').trim()
    if (!q) return
    setLoading(true)
    setError('')

    // Super-light intent routing
    const lower = q.toLowerCase()

    try {
      // OPEN WEBSITE intent: e.g., "open youtube", "open https://example.com", "open google.com"
      if (/^(open|launch)\b/.test(lower)) {
        const after = q.replace(/^\s*(open|launch)\s*/i, '').trim()
        if (after) {
          // If it looks like a URL or domain, normalize; otherwise, treat as a Google search
          let url = after
          const hasProtocol = /^https?:\/\//i.test(url)
          const looksLikeDomain = /\.[a-z]{2,}(\/[\S]*)?$/i.test(url)
          if (!hasProtocol && looksLikeDomain) {
            url = 'https://' + url
          }
          if (!hasProtocol && !looksLikeDomain) {
            url = 'https://www.google.com/search?q=' + encodeURIComponent(after)
          }
          setResponse(`Opening ${url}`)
          speak(`Opening ${after}`)
          // Open safely in a new tab
          window.open(url, '_blank', 'noopener,noreferrer')
          return
        }
      }

      // SEARCH intent: e.g., "search for solar dryer", "search drip irrigation kit"
      if (/^search\b/.test(lower)) {
        const term = q.replace(/^\s*search\s*(for\s*)?/i, '').trim()
        if (term) {
          const url = 'https://www.google.com/search?q=' + encodeURIComponent(term)
          setResponse(`Searching the web for: ${term}`)
          speak(`Searching the web for ${term}`)
          window.open(url, '_blank', 'noopener,noreferrer')
          return
        }
      }

      // Marketplace search intent
      if (/(price|buy|cost|market|purchase|where can i get|mall)/.test(lower)) {
        const termMatch = lower.match(/(?:of|for|on) (.+)$/)
        const term = termMatch?.[1] || q
        const url = `/api/marketplace/search?q=${encodeURIComponent(term)}`
        const resp = await fetch(url)
        const data = await resp.json()
        if (data?.links) {
          const msg = `Here are some places to find ${term}: Google, Amazon, Flipkart and JioMart. I've shown helpful links below.`
          setResponse(msg + `\n\nLinks:\n- Google: ${data.links.google}\n- Amazon: ${data.links.amazon}\n- Flipkart: ${data.links.flipkart}\n- JioMart: ${data.links.jiomart}`)
          speak(`Here are some places to find ${term}. Check the links on your screen.`)
          return
        }
      }

      // Weather/soil monitoring intent (demo guidance)
      if (/(weather|soil|moisture|temperature|rain|forecast)/.test(lower)) {
        const hint = `To check local weather and soil metrics, enable location in your app and call the Monitor feature. For example: /api/monitor?lat=12.97&lon=77.59`
        setResponse(hint)
        speak('You can check local weather and soil metrics using the monitor endpoint. I have shown an example on your screen.')
        return
      }

      // Navigation intent
      if (/(go to|open|navigate).*(marketplace|innovations|training|schemes|contact|community|home)/.test(lower)) {
        const destMatch = lower.match(/(marketplace|innovations|training|schemes|contact|community|home)/)
        const dest = destMatch?.[1] || 'home'
        const path = dest === 'home' ? '/' : `/${dest}`
        setResponse(`Opening ${dest}...`)
        speak(`Opening ${dest}`)
        setTimeout(() => { window.location.href = path }, 600)
        return
      }

      // Default helpful fallback
      const generic = `I heard: "${q}". I can help with marketplace searches, weather/soil monitoring guidance, and navigation. Try: "Find price of drip irrigation kit" or "Open marketplace".`
      setResponse(generic)
      speak('I can help with marketplace searches, weather and soil guidance, and navigation. Try asking me to find the price of an item or open a section.')
    } catch (e) {
      console.error(e)
      setError('Sorry, something went wrong while processing your request.')
      speak('Sorry, something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="container" style={{ marginTop: 16 }}>
      <div className="card" style={{ padding: 16 }}>
        <h3>AI Voice Assistant</h3>
        <p>Ask about prices, navigation, or weather/soil guidance. Click the mic, speak, and I will respond.</p>
        <div className="links" style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 8, flexWrap: 'wrap' }}>
          <button className="btn-link" onClick={toggleListening}>
            {listening ? 'Stop' : '🎤 Start Talking'}
          </button>
          <button className="btn-link" onClick={() => handleQuery(transcript || 'Open marketplace')}>Try Example</button>
        </div>
        <div style={{ marginTop: 12 }}>
          <label style={{ display: 'block', fontWeight: 600, marginBottom: 6 }}>Or type your question</label>
          <div style={{ display: 'flex', gap: 8 }}>
            <input
              type="text"
              placeholder="e.g., Find price of solar dryer"
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              style={{ flex: 1, padding: 8 }}
            />
            <button className="btn-link" onClick={() => handleQuery(transcript)}>Ask</button>
          </div>
        </div>

        {loading && <div className="meta" style={{ marginTop: 10 }}>Thinking...</div>}
        {error && <div className="meta" style={{ marginTop: 10, color: 'crimson' }}>{error}</div>}

        {(response || (!SpeechRecognition)) && (
          <div style={{ marginTop: 12 }}>
            {!SpeechRecognition && (
              <div className="meta" style={{ marginBottom: 6 }}>
                Note: Voice recognition is not supported in this browser. You can still type questions below.
              </div>
            )}
            {response && (
              <pre style={{ whiteSpace: 'pre-wrap', background: '#fafafa', padding: 12, borderRadius: 8 }}>
                {response}
              </pre>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
