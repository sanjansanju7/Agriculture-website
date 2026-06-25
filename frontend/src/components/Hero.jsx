import './hero.css'
import { Link } from 'react-router-dom'

export default function Hero(){
  return (
    <section className="hero">
      <div className="hero-inner">
        <h1>Student Innovation: Swadeshi for Atmanirbhar Bharat</h1>
        <p>Empowering Agriculture, FoodTech and Rural Development through local innovation and digital ecosystems.</p>
        <div className="cta">
          <Link className="btn primary" to="/innovations">Explore Innovations</Link>
          <Link className="btn" to="/marketplace">Open Marketplace</Link>
        </div>
      </div>
    </section>
  )
}
