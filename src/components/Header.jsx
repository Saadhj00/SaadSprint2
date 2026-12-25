function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label="NAJM, retour en haut">
          <span className="brand-mark">N</span>
          <span>
            <strong>NAJM</strong>
            <small>SPRINT HUB</small>
          </span>
        </a>

        <nav className="main-nav" aria-label="Navigation principale">
          <a href="#programme">Programme</a>
          <a href="#projet">Projet</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="button button-small" href="#contact">
          Rejoindre
        </a>
      </div>
    </header>
  )
}

export default Header
