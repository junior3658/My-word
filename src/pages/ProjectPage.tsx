import { Link, useParams } from 'react-router-dom'
import { projects, TBD } from '../data/content'

export default function ProjectPage() {
  const { slug } = useParams()
  const p = projects.find(x => x.slug === slug)
  if (!p) return (<main className="page"><Link className="btn" to="/">Retour à l’accueil</Link><h1>Projet introuvable</h1><p>Ce projet n’existe pas. Retourne à la liste depuis l’accueil.</p></main>)
  const i = projects.indexOf(p), next = projects[(i + 1) % projects.length]
  return (
    <main className="page">
      <Link className="btn" to="/">Retour à l’accueil</Link>
      <p className="muted">{p.category}</p>
      <h1>{p.name}</h1>
      <p className="meta"><span className="badge">{p.status}</span><span className="badge">{p.mode === 'Équipe' ? 'Projet d’équipe' : 'Individuel ou équipe : à préciser'}</span></p>
      <p className="lede">{p.summary}</p>
      {p.image
        ? <figure className="shot real"><img src={`${import.meta.env.BASE_URL}projects/${p.image}`} alt={`Aperçu de l’interface de ${p.name}`} loading="lazy" /><figcaption className="muted">Aperçu de l’interface</figcaption></figure>
        : <div className="shot" role="img" aria-label="Emplacement réservé pour une capture d’écran">Capture d’écran à ajouter</div>}
      <h2>Fonctionnalités</h2><ul>{p.features.map(f => <li key={f}>{f}</li>)}</ul>
      <h2>Technologies</h2><ul className="tags">{p.stack.map(s => <li key={s}>{s}</li>)}</ul>
      <h2>Ma contribution</h2><p>{p.contribution}</p>
      <h2>Difficultés, résultats, perspectives</h2><p className="muted">{TBD}</p>
      <p><Link className="btn solid" to={`/projets/${next.slug}`}>Projet suivant : {next.name}</Link></p>
    </main>
  )
}
