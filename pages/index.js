import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Dashboard from '../components/Dashboard'
import Hills from '../components/Hills'
import Logos from '../components/Logos'

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-bg1 to-bg2 p-8">
      <div className="relative w-full max-w-6xl rounded-container bg-gradient-to-b from-bg1 to-bg2 border border-white/60 shadow-soft overflow-hidden" style={{borderRadius:32}}>
        <Navbar />
        <main className="px-12 pb-12 pt-12">
          <Hero />
          <div className="mt-10 flex justify-center">
            <Dashboard />
          </div>
        </main>
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
          <Hills />
        </div>
        <div className="absolute bottom-6 w-full flex justify-center">
          <Logos />
        </div>
      </div>
    </div>
  )
}
