function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">FORMATION WEB · 2026–2027</p>
          <h1>
            Une semaine.
            <br />
            Un sprint. Un projet.
          </h1>
          <p className="hero-text">
            Apprendre vite. Construire bien. Livrer ensemble. Une immersion
            pratique pour passer du concept au code.
          </p>
          <div className="hero-actions">
            <a className="button" href="#programme">
              Découvrir le programme
            </a>
            <a className="button button-secondary" href="#projet">
              Voir le projet React
            </a>
          </div>
        </div>

        <aside className="stats-card" aria-label="Statistiques de la formation">
          <p className="stats-kicker">
            <span aria-hidden="true">◉</span> IMMERSION EN ÉQUIPE
          </p>
          <dl className="stats-list">
            <div>
              <dt>7</dt>
              <dd>sprints</dd>
            </div>
            <div>
              <dt>5</dt>
              <dd>jours / sprint</dd>
            </div>
            <div>
              <dt>2</dt>
              <dd>groupes</dd>
            </div>
          </dl>
          <p className="stats-footer">Semaine 02 · React</p>
        </aside>
      </div>
    </section>
  )
}

export default Hero
