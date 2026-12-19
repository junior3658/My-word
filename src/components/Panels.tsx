import { useState } from 'react'
import { Link } from 'react-router-dom'
import { contact, experiences, others, projects, skills, vision } from '../data/content'

function Copy({ text }: { text: string }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 2000) } catch { window.location.href = `mailto:${text}` }
  }
  return <button className="btn" onClick={copy}>{done ? 'Email copié' : 'Copier l’email'}</button>
}

export default function Panel({ id }: { id: string }) {
  switch (id) {
    case 'profil':
      return (<div className="panel-body prose">
        <p className="quote">Je ne veux pas simplement utiliser la technologie. Je veux comprendre comment elle fonctionne, apprendre à la concevoir et créer les systèmes de demain.</p>
        <p>Je suis Junior Ngwej, étudiant en BAC 3 Intelligence Artificielle et développeur logiciel. Mon parcours se situe entre développement logiciel, IA et ingénierie informatique : applications, backend, Machine Learning et intégration de systèmes intelligents dans des solutions concrètes.</p>
        <p>Je cherche aussi à comprendre les fondements mathématiques et techniques de ce que j’utilise : algèbre linéaire, probabilités, optimisation, algorithmique.</p>
        <p>Mon ambition : concevoir, développer et déployer des systèmes intelligents.</p>
      </div>)
    case 'competences':
      return (<div className="panel-body">{skills.map(s => (
        <section key={s.level}><h3>{s.level}</h3><ul className="tags">{s.items.map(i => <li key={i}>{i}</li>)}</ul></section>))}</div>)
    case 'experience':
      return (<div className="panel-body">{experiences.map(e => (
        <section key={e.org}><h3>{e.org}</h3><p>{e.what}</p><p className="muted">Dates et missions : à compléter.</p></section>))}</div>)
    case 'projets':
      return (<div className="panel-body">
        <ul className="plist">{projects.map(p => (
          <li key={p.slug}><Link to={`/projets/${p.slug}`}><strong>{p.name}</strong><span>{p.category}</span><em>{p.status}</em></Link></li>))}</ul>
        <h3>Autres initiatives</h3>
        <ul className="others">{others.map(([n, d]) => <li key={n}><strong>{n}</strong> {d}</li>)}</ul>
      </div>)
    case 'vision':
      return (<div className="panel-body">
        <p className="prose">Problème réel, analyse, mathématiques, algorithmes, modèle IA, architecture logicielle, développement, déploiement, application réelle.</p>
        <div className="axes">{vision.map(([t, d]) => <section key={t}><h3>{t}</h3><p>{d}</p></section>)}</div></div>)
    default:
      return (<div className="panel-body prose">
        <p className="quote">Construisons quelque chose d’intelligent.</p>
        <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
        <p><Copy text={contact.email} /> <a className="btn" href={contact.github} target="_blank" rel="noreferrer">GitHub</a></p>
        <p className="muted">LinkedIn, CV et formulaire de contact : à ajouter.</p></div>)
  }
}
