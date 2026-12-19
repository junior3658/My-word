import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/content'

export default function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)
  if (!project) return <main className="page"><Link className="btn ghost" to="/">← Retour au portfolio</Link><h1>Projet introuvable</h1><p>Cette étude de cas n’est pas disponible.</p></main>

  const index = projects.indexOf(project)
  const next = projects[(index + 1) % projects.length]
  const base = import.meta.env.BASE_URL
  return <main className="case-page">
    <header className="case-header"><Link className="brand" to="/">JUNIOR NGWEJ<span> / PORTFOLIO</span></Link><Link className="back-link" to="/">← Tous les projets</Link></header>
    <section className="case-hero">
      <p className="eyebrow">{project.number} / {project.category}</p>
      <h1>{project.name}</h1>
      <p className="case-summary">{project.summary}</p>
      <div className="case-badges"><span>{project.status}</span><span>{project.mode === 'Équipe' ? 'Projet d’équipe' : project.mode === 'Individuel' ? 'Projet individuel' : 'Mode de travail à préciser'}</span></div>
    </section>
    {project.image ? <figure className="case-image"><img src={base + project.image} alt={`Capture du projet ${project.name}`} /><figcaption>Visuel du projet — fichier présent dans les ressources du portfolio.</figcaption></figure> : <div className="case-visual"><span>{project.number}</span><strong>{project.category}</strong><i /></div>}
    <div className="case-content">
      <section className="case-block"><p className="eyebrow">01 / THE PROBLEM</p><h2>Le contexte</h2><p>{project.problem}</p></section>
      <section className="case-block"><p className="eyebrow">02 / THE APPROACH</p><h2>L’approche</h2><p>{project.approach}</p></section>
      <section className="case-block"><p className="eyebrow">03 / BUILD STATUS</p><h2>Fonctionnalités & avancement</h2><ul className="feature-list">{project.features.map(feature => <li key={feature.label}><span>{feature.label}</span><em className={`state state-${feature.state.toLowerCase().replaceAll(' ', '-')}`}>{feature.state}</em></li>)}</ul></section>
      <section className="case-block"><p className="eyebrow">04 / TECHNOLOGY</p><h2>Stack technique</h2><ul className="tags">{project.stack.map(technology => <li key={technology}>{technology}</li>)}</ul></section>
      <section className="case-block"><p className="eyebrow">05 / MY CONTRIBUTION</p><h2>Ma contribution</h2><p>{project.contribution}</p></section>
      <section className="case-block"><p className="eyebrow">06 / WHAT I LEARNED</p><h2>Ce que j’en retiens</h2><p>{project.learning}</p></section>
    </div>
    <footer className="case-next"><div><p className="eyebrow">NEXT CASE / {next.number}</p><h2>{next.name}</h2></div><Link className="btn solid" to={`/projets/${next.slug}`}>Découvrir le projet ↗</Link></footer>
  </main>
}
