import { experiences, others, projects, skills, contact } from '../data/content'

const skillMarks: Record<string, string> = {
  'Développement logiciel': '</>', 'Intelligence artificielle': '✳', 'En apprentissage': '↗', 'Domaines à explorer': '⌘',
}
const projectVisuals: Record<string, string> = {
  'orient-plus': 'OP', 'snipr-rdc': 'SR', 'nova-ai-circuit-designer': 'NOVA',
  'sos-connect': 'SOS', 'kashflow': 'K$', 'eny-pdf-manager': 'PDF',
  'counts-for-me': 'CV', 'pierrette-mode': 'PM',
}
const extraProjects = others.map(item => ({ ...item, status: 'Concept / laboratoire' }))

export default function ProfilePortfolio() {
  return (
    <>
      <section className="profile-section" id="profil" aria-labelledby="profile-title">
        <div className="profile-shell">
          <div className="profile-photo-wrap">
            <div className="profile-photo" role="img" aria-label="Emplacement réservé à la photo de Junior Ngwej">
              <span className="profile-photo-mark">JN</span>
              <span className="profile-photo-hint">PHOTO DE PROFIL<br/>À AJOUTER</span>
            </div>
            <span className="profile-photo-index">01 — PROFILE</span>
          </div>
          <div className="profile-copy">
            <p className="profile-kicker">INGÉNIEUR EN FORMATION · LUBUMBASHI, RDC</p>
            <h1 id="profile-title">Junior<br/><em>Ngwej.</em></h1>
            <p className="profile-role">Software Developer <span>·</span> Étudiant en Intelligence Artificielle</p>
            <p className="profile-bio">Je construis des applications et j’explore l’intelligence artificielle avec une approche orientée ingénierie. Mon objectif : comprendre les systèmes en profondeur, du modèle mathématique jusqu’à leur déploiement dans le monde réel.</p>
            <div className="profile-facts">
              <div><strong>BAC 3</strong><span>Intelligence artificielle</span></div>
              <div><strong>2 ans</strong><span>Stages · Connexe Africa</span></div>
              <div><strong>1 an</strong><span>Service informatique · UPL</span></div>
            </div>
            <div className="profile-links">
              <a href={contact.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href={'mailto:' + contact.email}>Me contacter ↗</a>
              <span>Lubumbashi, République démocratique du Congo</span>
            </div>
          </div>
        </div>
      </section>

      <section className="skills-section" id="competences" aria-labelledby="skills-title">
        <div className="section-heading">
          <p className="profile-kicker">02 / TOOLKIT</p>
          <h2 id="skills-title">Des outils.<br/><em>Une méthode.</em></h2>
          <p>Compétences pratiquées, axes d’apprentissage et domaines d’exploration — sans confondre maîtrise et découverte.</p>
        </div>
        <div className="skills-grid">
          {skills.map(group => (
            <article className="skill-card" key={group.level}>
              <span className="skill-symbol" aria-hidden="true">{skillMarks[group.level] ?? '✳'}</span>
              <p>{group.level}</p><small>{group.note}</small>
              <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-strip" id="experience">
        <p className="profile-kicker">03 / EXPÉRIENCE</p>
        <div className="experience-list">
          {experiences.map((item, index) => <article key={item.org}>
            <span>0{index + 1}</span><div><h3>{item.org}</h3><p>{item.role} · {item.period}</p><small>{item.description}</small></div>
          </article>)}
        </div>
      </section>

      <section className="all-projects-section" id="all-projects" aria-labelledby="all-projects-title">
        <div className="section-heading project-heading">
          <p className="profile-kicker">04 / SELECTED WORK & LABS</p>
          <h2 id="all-projects-title">Projets &<br/><em>expérimentations.</em></h2>
          <p>Produits, prototypes et concepts. Les visuels manquants pourront être ajoutés plus tard ; les cartes restent volontairement lisibles sans capture.</p>
        </div>
        <div className="all-projects-grid">
          {projects.map(project => <a className="all-project-card" href={'#/projets/' + project.slug} key={project.slug}>
            <div className="project-art" aria-hidden="true"><span>{projectVisuals[project.slug] ?? 'AI'}</span><i>↗</i></div>
            <div className="all-project-meta"><span>{project.category}</span><span>{project.number}</span></div>
            <h3>{project.name}</h3><p>{project.summary}</p>
            <div className="project-card-bottom"><span>{project.status}</span><span>{project.stack.slice(0, 3).join(' · ')}</span></div>
          </a>)}
          {extraProjects.map((project, index) => <article className="all-project-card concept-card" key={project.name}>
            <div className="project-art" aria-hidden="true"><span>{project.name.slice(0, 2).toUpperCase()}</span><i>＋</i></div>
            <div className="all-project-meta"><span>CONCEPT / LABORATOIRE</span><span>{String(index + 9).padStart(2, '0')}</span></div>
            <h3>{project.name}</h3><p>{project.description}</p>
            <div className="project-card-bottom"><span>À documenter</span><span>Visuel à ajouter</span></div>
          </article>)}
        </div>
      </section>
    </>
  )
}
