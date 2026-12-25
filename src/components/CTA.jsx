function CTA({ title, text, email }) {
  return (
    <section className="cta-section" id="contact">
      <div className="container">
        <div className="cta-box">
          <p className="cta-kicker">PRÊT À COMMENCER</p>
          <h2>{title}</h2>
          <p>{text}</p>
          <a className="button" href={`mailto:${email}`}>
            Rejoindre la formation
          </a>
        </div>
      </div>
    </section>
  )
}

export default CTA
