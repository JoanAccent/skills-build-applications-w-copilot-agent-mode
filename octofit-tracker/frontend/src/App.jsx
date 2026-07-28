import './App.css'

function App() {
  return (
    <main className="app-shell">
      <section className="hero-card">
        <p className="eyebrow">OctoFit Tracker</p>
        <h1>Modern multi-tier fitness tracking</h1>
        <p className="lead">
          A React 19 front end, an Express + TypeScript API, and MongoDB-backed data
          services ready for your next workout challenge.
        </p>
        <div className="pill-row">
          <span className="pill">React 19</span>
          <span className="pill">Vite</span>
          <span className="pill">Express</span>
          <span className="pill">MongoDB</span>
        </div>
      </section>
    </main>
  )
}

export default App
