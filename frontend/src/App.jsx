import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Innovations from './pages/Innovations'
import Marketplace from './pages/Marketplace'
import Training from './pages/Training'
import Community from './pages/Community'
import Schemes from './pages/Schemes'
import Contact from './pages/Contact'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/innovations" element={<Innovations />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/training" element={<Training />} />
          <Route path="/community" element={<Community />} />
          <Route path="/schemes" element={<Schemes />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<div className="container"><h2>Not Found</h2></div>} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App
