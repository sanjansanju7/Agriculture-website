import Hero from '../components/Hero'
import Stats from '../components/Stats'
import FeatureCard from '../components/FeatureCard'
import CTA from '../components/CTA'
import Newsletter from '../components/Newsletter'
import './pages.css'
import { useLocation } from 'react-router-dom'
import MyHome from './MyHome'
import VoiceAssistant from '../components/VoiceAssistant'

export default function Home(){
  const location = useLocation()
  const params = new URLSearchParams(location.search)
  if (params.get('my') === '1') {
    return <MyHome />
  }
  const features = [
    { title: 'Precision Farming', description: 'low-cost IoT sensors and analytics to optimize yields.', icon: '📡' },
    { title: 'FoodTech', description: 'Processing, packaging, and cold-chain solutions for MSMEs.', icon: '🍱' },
    { title: 'Rural Fintech', description: 'Credit, insurance and direct marketplace access.', icon: '💳' },
  ]
  return (
    <>
      <Hero />
      <div className="container">
        <div className="grid">
          {features.map(f => <FeatureCard key={f.title} {...f} />)}
        </div>
      </div>
      <Stats />
      <VoiceAssistant />
      <CTA />
      <Newsletter />
    </>
  )
}
