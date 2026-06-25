import './feature-card.css'

export default function FeatureCard({ title, description, icon="🌾" }){
  return (
    <div className="feature-card">
      <div className="icon" aria-hidden>{icon}</div>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  )
}
