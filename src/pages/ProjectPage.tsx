import type { CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/content'

const luminance = (hex: string) => {
  const rgb = hex.replace('#', '').match(/.{2}/g)!.map(value => parseInt(value, 16) / 255)
  const linear = rgb.map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4)
  return .2126 * linear[0] + .7152 * linear[1] + .0722 * linear[2]
}
const buttonInk = (accent: string) => {
  const light = luminance(accent)
  const ratio = (a: number, b: number) => (Math.max(a, b) + .05) / (Math.min(a, b) + .05)
  return ratio(light, 1) >= ratio(light, .005) ? '#FFFFFF' : '#101010'
}

export default function ProjectPage() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)
  if (!project) return <main className="standalone-case-page"><Link className="standalone-back" to="/">← Retour au portfolio</Link><h1>Projet introuvable</h1><p>Cette étude de cas n’est pas disponible.</p></main>

  const index = projects.indexOf(project)
  const next = projects[(index + 1) % projects.length]
  const base = import.meta.env.BASE_URL
  return (
    <main className="standalone-case-page" style={{
      '--bg': project.theme.bg,
      '--fg': project.theme.fg,
      '--accent': project.theme.accent,
      '--accent-ink': buttonInk(project.theme.accent),
      '--overlay': project.theme.overlay,
    } as CSSProperties}>
      <header className="standalone-case-header">
        <Link to="/" className="standalone-case-brand">JUNIOR NGWEJ <span>/ PORTFOLIO</span></Link>
        <Link className="standalone-back" to="/">← Tous les projets</Link>
      </header>
      <section className="standalone-case-hero">
        <p className="standalone-case-label">{project.number} / {project.category}</p>
        <h1>{project.name}</h1>
        <p>{project.summary}</p>
        <div className="standalone-case-badges"><span>{project.status}</span><span>{project.mode === 'Équipe' ? 'Projet d’équipe' : project.mode === 'Individuel' ? 'Projet individuel' : 'Mode de travail à préciser'}</span></div>
      </section>
      {project.image && <figure className="standalone-case-preview"><img src={base + project.image} alt={'Aperçu de l’interface de ' + project.name + ', données de démonstration'} /><figcaption>Aperçu de l’interface — cette capture contient des données de démonstration.</figcaption></figure>}
      <div className="project-detail-content standalone-case-content">
        <section className="project-detail-section"><p className="project-detail-label">01 / CONTEXTE</p><h3>Le problème</h3><p>{project.problem}</p></section>
        <section className="project-detail-section"><p className="project-detail-label">02 / APPROCHE</p><h3>La démarche</h3><p>{project.approach}</p></section>
        <section className="project-detail-section">
          <p className="project-detail-label">03 / AVANCEMENT</p><h3>Fonctionnalités</h3>
          <ul className="project-feature-list">{project.features.map(feature => <li key={feature.label}><span>{feature.label}</span><em>{feature.state}</em></li>)}</ul>
        </section>
        <section className="project-detail-section">
          <p className="project-detail-label">04 / TECHNOLOGIES</p><h3>Stack technique</h3>
          <ul className="project-tech-list">{project.stack.map(technology => <li key={technology}>{technology}</li>)}</ul>
        </section>
        <section className="project-detail-section"><p className="project-detail-label">05 / CONTRIBUTION</p><h3>Mon rôle</h3><p>{project.contribution}</p></section>
        <section className="project-detail-section"><p className="project-detail-label">06 / APPRENTISSAGE</p><h3>Ce que j’en retiens</h3><p>{project.learning}</p></section>
      </div>
      <footer className="standalone-case-next"><div><p className="standalone-case-label">PROJET SUIVANT</p><h2>{next.name}</h2></div><Link to={'/projets/' + next.slug}>Découvrir le projet ↗</Link></footer>
    </main>
  )
}
