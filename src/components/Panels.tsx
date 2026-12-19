import { useState } from 'react'
import { Link } from 'react-router-dom'
import { contact, experiences, others, projects, skills, vision } from '../data/content'

function Copy({ text }: { text: string }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setDone(true); window.setTimeout(() => setDone(false), 1800) }
    catch { window.location.href = `mailto:${text}` }
  }
  return <button className="btn ghost" onClick={copy}>{done ? 'Adresse copiée ✓' : 'Copier l’adresse'}</button>
}

export default function Panel({ id }: { id: string }) {
  switch (id) {
    case 'profil':
      return <div className="panel-body profile-panel">
        <p className="quote">« Je ne veux pas simplement utiliser la technologie. Je veux comprendre comment elle fonctionne, apprendre à la concevoir et créer les systèmes de demain. »</p>
        <div className="profile-columns"><div><p>Je suis <strong>Junior Ngwej</strong>, étudiant en troisième année de Bachelor en Intelligence Artificielle à l’Université Protestante de Lubumbashi. Mon parcours combine développement logiciel, backend et exploration des systèmes intelligents.</p><p>Je m’intéresse autant à la construction d’une application qu’aux mécanismes qui la rendent possible : algorithmique, données, modèles, architecture et déploiement.</p></div><aside><span>FOCUS</span><b>Software Engineering</b><b>Artificial Intelligence</b><b>Robotics & Embedded</b></aside></div>
      </div>
    case 'competences':
      return <div className="panel-body skills-panel">{skills.map(group => <section className="skill-group" key={group.level}><div><h3>{group.level}</h3><p>{group.note}</p></div><ul className="tags">{group.items.map(item => <li key={item}>{item}</li>)}</ul></section>)}</div>
    case 'experience':
      return <div className="panel-body timeline-panel">{experiences.map((item, index) => <article className="timeline-item" key={item.org}><span>0{index + 1}</span><div><p className="eyebrow">{item.period}</p><h3>{item.org}</h3><strong>{item.role}</strong><p>{item.description}</p><ul>{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul></div></article>)}</div>
    case 'projets':
      return <div className="panel-body projects-panel"><p className="panel-intro">Chaque projet est présenté avec son contexte, son approche, mon rôle et son état d’avancement. Les pistes futures sont explicitement distinguées de ce qui a déjà été réalisé.</p><div className="panel-project-list">{projects.map(project => <Link to={`/projets/${project.slug}`} key={project.slug}><span>{project.number}</span><div><small>{project.category}</small><h3>{project.name}</h3><p>{project.summary}</p></div><i>↗</i></Link>)}</div><h3 className="subheading">Autres explorations</h3><div className="other-grid">{others.map(item => <div key={item.name}><strong>{item.name}</strong><p>{item.description}</p></div>)}</div></div>
    case 'vision':
      return <div className="panel-body vision-panel"><p className="quote">Du problème réel au système déployé : comprendre chaque étape, et ne pas s’arrêter au prototype.</p><div className="vision-grid">{vision.map(item => <article key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div><p className="panel-note">Mon objectif est de développer une maîtrise transversale : mathématiques, algorithmique, ingénierie logicielle, IA, déploiement et interaction avec le monde physique.</p></div>
    default:
      return <div className="panel-body contact-panel"><p className="quote">Une idée ambitieuse mérite une bonne conversation.</p><p>Pour une collaboration, un projet, une opportunité ou un échange technique, vous pouvez me joindre ici :</p><a className="contact-email" href={`mailto:${contact.email}`}>{contact.email} ↗</a><div className="contact-actions"><Copy text={contact.email} /><a className="btn ghost" href={contact.github} target="_blank" rel="noreferrer">GitHub ↗</a></div><p className="panel-note">Basé à Lubumbashi, République démocratique du Congo.</p></div>
  }
}
