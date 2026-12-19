import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'
import { chapters } from '../data/content'
import Panel from './Panels'

gsap.registerPlugin(Flip)
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Deck() {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState<number | null>(null)
  const cards = useRef<(HTMLElement | null)[]>([])
  const closeBtn = useRef<HTMLButtonElement>(null)

  // Ouverture/fermeture : on capture l'état, React change la classe, GSAP Flip anime la différence.
  const morph = (next: number | null) => {
    const el = cards.current[next ?? (open as number)]
    const state = el ? Flip.getState(el) : null
    flushSync(() => setOpen(next))
    if (el && state) Flip.from(state, { duration: calm() ? 0 : 0.7, ease: 'power3.inOut', scale: false })
  }
  const go = (d: number) => {
    const n = (active + d + chapters.length) % chapters.length
    setActive(n)
    cards.current[n]?.parentElement?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', inline: 'center', block: 'nearest' })
  }

  useEffect(() => {
    if (open === null) return
    closeBtn.current?.focus()
    if (!calm()) gsap.from('.panel-body > *', { opacity: 0, y: 16, stagger: 0.06, delay: 0.35, duration: 0.5 })
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') morph(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const c = chapters[active]
  return (
    <main className="deck" style={{ ['--tint' as string]: c.tint }}>
      <header className="top">
        <span className="brand">Junior Ngwej</span>
        <span className="roles">Software Developer, AI Enthusiast, Technology Innovator</span>
      </header>
      <section className="lead">
        <p className="hook">Transforming ideas into intelligent digital solutions.</p>
        <div key={active} className="swap">
          <h1>{c.title}</h1>
          <p className="blurb">{c.blurb}</p>
          <button className="btn solid" onClick={() => morph(active)}>Ouvrir {c.title.toLowerCase()}</button>
        </div>
      </section>
      <div className="rail" aria-label="Chapitres du portfolio">
        {chapters.map((ch, i) => {
          const isOpen = open === i
          return (
            <div className="slot" key={ch.id} onMouseEnter={() => open === null && setActive(i)}>
              <article ref={el => { cards.current[i] = el }} className={'card' + (isOpen ? ' open' : '') + (i === active ? ' on' : '')}
                {...(isOpen ? { role: 'dialog', 'aria-modal': true, 'aria-label': ch.title } : { role: 'button', tabIndex: 0 })}
                onFocus={() => open === null && setActive(i)}
                onClick={() => open === null && morph(i)}
                onKeyDown={e => { if (e.key === 'Enter' && open === null) morph(i) }}>
                <h2>{ch.title}</h2>
                {!isOpen && <p>{ch.blurb}</p>}
                {isOpen && (<>
                  <button ref={closeBtn} className="btn close" onClick={e => { e.stopPropagation(); morph(null) }}>Fermer</button>
                  <Panel id={ch.id} />
                </>)}
              </article>
            </div>)
        })}
      </div>
      <footer className="controls">
        <button className="btn round" aria-label="Chapitre précédent" onClick={() => go(-1)}>‹</button>
        <button className="btn round" aria-label="Chapitre suivant" onClick={() => go(1)}>›</button>
        <div className="bar" aria-hidden><i style={{ width: `${((active + 1) / chapters.length) * 100}%` }} /></div>
        <span className="count">{active + 1} / {chapters.length}</span>
      </footer>
    </main>
  )
}
