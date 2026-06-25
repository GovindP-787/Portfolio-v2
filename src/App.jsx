import './App.css'
import { Navbar } from './components/navbar.jsx'
import Hero from './components/hero.jsx'
import About from './components/about.jsx'
function App() {
  return(
    <div className="min-h-screen bg-gradient-to-b from-[#2B2A2A] via-[#111111] to-black text-white m-0">
    <Navbar />
    <Hero />
    <About />
    

    </div>
  );
}

export default App
