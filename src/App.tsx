import Navbar from "./components/layout/Navbar"
import Hero from "./components/sections/Hero"
import EntityLogic from "./components/sections/EntityLogic"
import Features from "./components/sections/Features"
import CVPreview from "./components/sections/CVPreview"
import TechStack from "./components/sections/TechStack"
import Footer from "./components/layout/Footer"

function App() {
  return (
    <div className="min-h-screen font-sans bg-background selection:bg-primary/20 selection:text-primary overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <EntityLogic />
        <Features />
        <CVPreview />
        <TechStack />
      </main>
      <Footer />
    </div>
  )
}

export default App
