import './App.css'
import { Navbar } from './components/navbar.jsx'
import Hero from './components/hero.jsx'

function App() {
  return(
    <div className="min-h-screen bg-gradient-to-b from-[#2B2A2A] via-[#111111] to-[#141313] text-white">
    <Navbar />
    <Hero />

    </div>
  );
}

export default App
