import SectionTitle from './SectionTitle'

function Project() {
  const points = ['Vite + React', 'JSX & props', 'CSS responsive', 'Livraison GitHub']

  return (
    <section className="project-section" id="projet">
      <div className="container project-grid">
        <div className="project-copy">
          <SectionTitle
            kicker="Projet du sprint 02"
            title="Une landing page en React."
            light
          />
          <ul className="project-list">
            {points.map((point) => (
              <li key={point}>
                <span aria-hidden="true">✓</span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="code-card" aria-label="Exemple de code React">
          <div className="code-head">
            <span>App.jsx</span>
            <span>JSX</span>
          </div>
          <pre>
            <code>
              <span className="code-green">import</span>{' '}
              {'{ '}Landing{' } '}<span className="code-green">from</span>{' '}
              <span className="code-lime">'./Landing'</span>
              {'\n\n'}
              <span className="code-green">export default</span> <span className="code-green">function</span>{' '}
              <span className="code-lime">App</span>() {'{'}
              {'\n'}
              {'  return <Landing />'}
              {'\n'}
              {'}'}
            </code>
          </pre>
        </div>
      </div>
    </section>
  )
}

export default Project
