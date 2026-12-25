const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="footer-brand" href="#top" aria-label="NAJM, retour en haut">
          <span className="brand-mark">N</span>
          <strong>NAJM</strong>
        </a>
        <p>© {currentYear} NAJM — Formation web G1 & G2</p>
        <nav aria-label="Navigation secondaire">
          <a href="#programme">Programme</a>
          <a href="#projet">Projet</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </footer>
  )
}

export default Footer
