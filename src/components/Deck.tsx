import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { chapters, projects } from '../data/content'
import Panel from './Panels'
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Deck() {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState<number | null>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)

  const morph = (next: number | null) => setOpen(next)

  const go = (direction: number) => {
    const next = (active + direction + chapters.length) % chapters.length
    setActive(next)
    cards.current[next]?.parentElement?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', inline: 'center', block: 'nearest' })
  }

  useEffect(() => {
    if (open === null) return
    closeBtn.current?.focus()
    if (!calm()) gsap.from('.chapter-modal > *', { opacity: 0, y: 18, stagger: 0.055, delay: 0.12, duration: 0.45, ease: 'power3.out' })
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') morph(null) }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [open])

  const chapter = chapters[active]
  return (
    <main className="deck" style={{ ['--tint' as string]: chapter.tint }}>
      <header className="top">
        <a className="brand" href="/" onClick={event => { event.preventDefault(); setOpen(null); setActive(0); document.getElementById("top")?.scrollIntoView({ behavior: calm() ? "auto" : "smooth" }) }}>JUNIOR NGWEJ<span> / PORTFOLIO</span></a>
        <nav className="top-nav" aria-label="Navigation principale">
          <a href="/" onClick={event => { event.preventDefault(); document.getElementById("work")?.scrollIntoView({ behavior: calm() ? "auto" : "smooth" }) }}>Projets</a><a href="/" onClick={event => { event.preventDefault(); document.getElementById("journey")?.scrollIntoView({ behavior: calm() ? "auto" : "smooth" }) }}>Parcours</a><a href="/" onClick={event => { event.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: calm() ? "auto" : "smooth" }) }}>Contact</a>
        </nav>
        <span className="availability"><i /> LUBUMBASHI, RDC</span>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span>PORTFOLIO — 2026</span><span>SOFTWARE · AI · ENGINEERING</span></p>
          <p className="hero-kicker">Je suis Junior Ngwej.</p>
          <h1>J’explore.<br /><em>Je construis.</em><br />Je comprends.</h1>
          <p className="hero-description">Étudiant en Intelligence Artificielle et développeur logiciel. Je transforme des idées en applications, prototypes et systèmes intelligents — avec l’envie de comprendre chaque couche, du modèle à l’architecture.</p>
          <div className="hero-actions">
            <a className="btn solid" href="/" onClick={event => { event.preventDefault(); document.getElementById("work")?.scrollIntoView({ behavior: calm() ? "auto" : "smooth" }) }}>Explorer mes projets <span>↘</span></a>
            <button className="btn ghost" onClick={() => morph(0)}>Découvrir mon parcours <span>↗</span></button>
          </div>
          <div className="hero-footnote"><span>01 — 08</span><span>BUILDING WHAT’S NEXT</span></div>
        </div>
        <div className="hero-art" aria-label="Composition graphique abstraite évoquant l'ingénierie et les systèmes intelligents">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <div className="art-core"><span>JN</span><small>INTELLIGENCE<br />IN MOTION</small></div>
          <span className="art-label label-a">AI / ML</span><span className="art-label label-b">SOFTWARE</span><span className="art-label label-c">ROBOTICS</span>
          <span className="art-index">FIG. 001 — SYSTEMS THINKING</span>
        </div>
      </section>

      <section className="ticker" aria-label="Domaines"><div>SOFTWARE ENGINEERING <b>✳</b> MACHINE LEARNING <b>✳</b> COMPUTER VISION <b>✳</b> AUTOMATION <b>✳</b> ROBOTICS <b>✳</b> SOFTWARE ENGINEERING <b>✳</b></div></section>

      <section className="section work-section" id="work">
        <div className="section-heading"><div><p className="eyebrow">SELECTED WORK / PROJECT ARCHIVE</p><h2>Des idées.<br /><em>Des systèmes.</em></h2></div><p>Une sélection de projets qui illustrent mon exploration du développement logiciel, de l’IA et des applications concrètes.</p></div>
        <div className="project-grid">
          {projects.map(project => (
            <a className="project-tile" href={`#/projets/${project.slug}`} key={project.slug}>
              <div className={`tile-visual ${project.image ? 'has-image' : ''}`}>
                {project.image ? <img src={`${import.meta.env.BASE_URL}${project.image}`} alt={`Aperçu de ${project.name}`} loading="lazy" /> : <div className="tile-graphic"><span>{project.number}</span><i /><b>{project.category.split('/')[0]}</b></div>}
                <span className="tile-arrow">↗</span>
              </div>
              <div className="tile-meta"><span>{project.category}</span><span>{project.status}</span></div>
              <h3>{project.name}</h3><p>{project.summary}</p>
            </a>
          ))}
        </div>
        <div className="section-end"><span>08 PROJECTS / CONTINUOUSLY EVOLVING</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="section journey-section" id="journey">
        <div className="section-heading"><div><p className="eyebrow">THE PERSON BEHIND THE CODE</p><h2>Un parcours<br /><em>en construction.</em></h2></div><p>Je ne veux pas simplement utiliser la technologie. Je veux comprendre comment elle fonctionne, apprendre à la concevoir et créer les systèmes de demain.</p></div>
        <div className="journey-grid">
          <article className="journey-card journey-main"><span className="eyebrow">01 / PROFIL</span><h3>Curiosité technique.<br /><em>Exécution concrète.</em></h3><p>Mon parcours se situe à l’intersection du développement logiciel et de l’intelligence artificielle. J’aime partir d’un problème, comprendre ses contraintes, puis construire une solution cohérente.</p><button className="text-link" onClick={() => morph(0)}>Lire mon histoire ↗</button></article>
          <article className="journey-card"><span className="eyebrow">02 / FORMATION</span><strong>BAC 3</strong><h3>Intelligence Artificielle</h3><p>Université Protestante de Lubumbashi</p></article>
          <article className="journey-card"><span className="eyebrow">03 / EXPÉRIENCE</span><strong>2 + 1</strong><h3>Années d’expérience terrain</h3><p>Deux années de stages chez Connexe Africa et une année au service informatique de l’UPL.</p><button className="text-link" onClick={() => morph(2)}>Voir le parcours ↗</button></article>
        </div>
      </section>

      <section className="section chapter-section">
        <div className="section-heading"><div><p className="eyebrow">EXPLORE THE PORTFOLIO</p><h2>Aller <em>plus loin.</em></h2></div><p>Ouvre les chapitres pour découvrir les compétences, les expériences, la vision et les moyens de me contacter.</p></div>
        <div className="chapter-grid">
          {chapters.map((item, index) => <button className="chapter-link" key={item.id} onClick={() => { setActive(index); morph(index) }}><span>{item.eyebrow}</span><strong>{item.title}</strong><i>↗</i><small>{item.blurb}</small></button>)}
        </div>
      </section>

      <footer className="site-footer" id="contact"><div><p className="eyebrow">HAVE A GOOD CHALLENGE?</p><h2>Construisons<br /><em>quelque chose d’utile.</em></h2></div><div className="footer-right"><a className="btn solid" href={`mailto:juniorngwej3@gmail.com`}>Me contacter ↗</a><p>Junior Ngwej · Lubumbashi, RDC</p><a href="https://github.com/Junior3658" target="_blank" rel="noreferrer">GitHub ↗</a></div><div className="footer-bottom"><span>© 2026 JUNIOR NGWEJ</span><span>BUILDING INTELLIGENT SOLUTIONS.</span><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>BACK TO TOP ↑</button></div></footer>
      {open !== null && <div className="chapter-overlay" role="dialog" aria-modal="true" aria-labelledby="chapter-title" onMouseDown={event => { if (event.target === event.currentTarget) morph(null) }}>
        <section className="chapter-modal">
          <button ref={closeBtn} className="modal-close" onClick={() => morph(null)} aria-label="Fermer le chapitre">✕ <span>FERMER</span></button>
          <p className="eyebrow">{chapters[open].eyebrow}</p>
          <h2 id="chapter-title">{chapters[open].title}</h2>
          <Panel id={chapters[open].id} />
        </section>
      </div>}
    </main>
  )
}
