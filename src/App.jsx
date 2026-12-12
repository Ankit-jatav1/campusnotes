
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Resources from './components/Resources'

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main>
        <Hero />
        <Resources />
      </main>
    </div>
  )
}

export default App
