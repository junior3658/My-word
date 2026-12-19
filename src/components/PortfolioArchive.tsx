import { experiences, others, projects } from '../data/content'

const marks: Record<string, string> = {
  'orient-plus': 'OP', 'snipr-rdc': 'SR', 'nova-ai-circuit-designer': 'NOVA',
  'sos-connect': 'SOS', 'kashflow': 'K$', 'eny-pdf-manager': 'PDF',
  'counts-for-me': 'CV', 'pierrette-mode': 'PM',
}

export default function PortfolioArchive() {
  return (
    <>
      <section className="all-projects-section" id="all-projects" aria-labelledby="all-projects-title">
        <div className="section-heading project-heading">
          <p className="profile-kicker">04 / SELECTED WORK & LABS</p>
          <h2 id="all-projects-title">Projets &<br/><em>expérimentations.</em></h2>
          <p>Produits, prototypes et pistes de recherche. Chaque projet présente son état réel ; les visuels dédiés seront ajoutés progressivement.</p>
        </div>
        <div className="all-projects-grid">
          {projects.map((project, index) => (
            <a className="all-project-card" href={'#/projets/' + project.slug} key={project.slug}>
              <div className={'project-art project-art-' + (index % 5)} aria-hidden="true">
                <span className="project-art-orbit orbit-one"/><span className="project-art-orbit orbit-two"/>
                <span className="project-art-code">{marks[project.slug] ?? 'AI'}</span><i>↗</i>
                <small>PROJECT / {project.number}</small>
              </div>
              <div className="all-project-meta"><span>{project.category}</span><span>{project.number}</span></div>
              <h3>{project.name}</h3><p>{project.summary}</p>
              <div className="project-card-bottom"><span>{project.status}</span><span>{project.stack.slice(0, 3).join(' · ')}</span></div>
            </a>
          ))}
          {others.map((item, index) => (
            <article className="all-project-card concept-card" key={item.name}>
              <div className="project-art project-art-concept" aria-hidden="true">
                <span className="project-art-orbit orbit-one"/><span className="project-art-orbit orbit-two"/>
                <span className="project-art-code">{item.name.slice(0, 2).toUpperCase()}</span><i>＋</i>
                <small>CONCEPT / {String(index + 9).padStart(2, '0')}</small>
              </div>
              <div className="all-project-meta"><span>CONCEPT / LABORATOIRE</span><span>{String(index + 9).padStart(2, '0')}</span></div>
              <h3>{item.name}</h3><p>{item.description}</p>
              <div className="project-card-bottom"><span>À documenter</span><span>Exploration</span></div>
            </article>
          ))}
        </div>
      </section>
      <section className="experience-strip" id="experience">
        <p className="profile-kicker">05 / EXPÉRIENCE</p>
        <div className="experience-list">
          {experiences.map((item, index) => <article key={item.org}>
            <span>0{index + 1}</span><div><h3>{item.org}</h3><p>{item.role} · {item.period}</p><small>{item.description}</small></div>
          </article>)}
        </div>
      </section>
    </>
  )
}
