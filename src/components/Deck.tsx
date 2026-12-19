import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { flushSync } from 'react-dom'
import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'
import { chapters } from '../data/content'
import { immersiveCards, type ImmersiveCard } from '../data/immersive'
import ImmersiveCarousel from './ImmersiveCarousel'
import ProjectReveal from './ProjectReveal'
import Panel from './Panels'
import ProfilePortfolio from './ProfilePortfolio'
import PortfolioArchive from './PortfolioArchive'
import PortfolioArchive from './PortfolioArchive'

gsap.registerPlugin(Flip)
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const luminance = (hex: string) => {
  const rgb = hex.replace('#', '').match(/.{2}/g)!.map(value => parseInt(value, 16) / 255)
  const linear = rgb.map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4)
  return .2126 * linear[0] + .7152 * linear[1] + .0722 * linear[2]
}
const contrastInk = (accent: string) => {
  const light = luminance(accent)
  const ratio = (a: number, b: number) => (Math.max(a, b) + .05) / (Math.min(a, b) + .05)
  return ratio(light, 1) >= ratio(light, .005) ? '#FFFFFF' : '#101010'
}

type FlipSnapshot = ReturnType<typeof Flip.getState>

export default function Deck() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [chapterOpen, setChapterOpen] = useState<number | null>(null)
  const [projectOpen, setProjectOpen] = useState<ImmersiveCard | null>(null)
  const [flipState, setFlipState] = useState<FlipSnapshot | null>(null)
  const pageRef = useRef<HTMLElement>(null)
  const bgA = useRef<HTMLDivElement>(null)
  const bgB = useRef<HTMLDivElement>(null)
  const bgActive = useRef<0 | 1>(0)
  const bgTimeline = useRef<gsap.core.Timeline | null>(null)
  const themeInitialized = useRef(false)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const closeChapterRef = useRef<HTMLButtonElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)
  const chapterTrigger = useRef<HTMLElement | null>(null)
  const origin = useRef({ x: 0, y: 0 })
  const active = immersiveCards[activeIndex]

  useLayoutEffect(() => {
    if (!pageRef.current) return
    gsap.set(pageRef.current, {
      '--bg': immersiveCards[0].theme.bg,
      '--fg': immersiveCards[0].theme.fg,
      '--accent': immersiveCards[0].theme.accent,
      '--accent-ink': contrastInk(immersiveCards[0].theme.accent),
      '--overlay': immersiveCards[0].theme.overlay,
    })
    if (bgA.current) {
      bgA.current.style.backgroundImage = 'url("' + import.meta.env.BASE_URL + immersiveCards[0].image + '")'
      gsap.set(bgA.current, { opacity: 1, scale: 1.04 })
    }
  }, [])

  useEffect(() => {
    const page = pageRef.current
    if (!page) return
    if (!themeInitialized.current) { themeInitialized.current = true; return }
    const theme = active.theme
    const duration = reducedMotion() ? 0 : .72
    gsap.to(page, {
      duration,
      ease: 'power2.inOut',
      '--bg': theme.bg,
      '--fg': theme.fg,
      '--accent': theme.accent,
      '--accent-ink': contrastInk(theme.accent),
      '--overlay': theme.overlay,
      overwrite: 'auto',
    })
    bgTimeline.current?.kill()
    const nextIndex = bgActive.current === 0 ? 1 : 0
    const nextLayer = nextIndex === 0 ? bgA.current : bgB.current
    const currentLayer = bgActive.current === 0 ? bgA.current : bgB.current
    if (nextLayer) {
      nextLayer.style.backgroundImage = 'url("' + import.meta.env.BASE_URL + active.image + '")'
      gsap.set(nextLayer, { opacity: 0, scale: 1.1 })
      if (currentLayer) gsap.set(currentLayer, { opacity: 1, scale: 1.035 })
      const timeline = gsap.timeline({ onComplete: () => { bgActive.current = nextIndex as 0 | 1 } })
      timeline.to(nextLayer, { opacity: 1, scale: 1.035, duration, ease: 'power2.inOut' }, 0)
      if (currentLayer) timeline.to(currentLayer, { opacity: 0, duration, ease: 'power2.inOut' }, 0)
      bgTimeline.current = timeline
    }
    if (titleRef.current && !reducedMotion()) {
      const words = titleRef.current.querySelectorAll('.project-title-word')
      gsap.fromTo(words, { yPercent: 115, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .58, stagger: .055, ease: 'power3.out', overwrite: true })
    }
  }, [activeIndex])

  useEffect(() => {
    if (chapterOpen === null) return
    closeChapterRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const dialog = document.querySelector<HTMLElement>('.chapter-dialog')
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); setChapterOpen(null); return }
      if (event.key !== 'Tab' || !dialog) return
      const items = Array.from(dialog.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'))
      if (!items.length) return
      if (event.shiftKey && document.activeElement === items[0]) { event.preventDefault(); items[items.length - 1].focus() }
      else if (!event.shiftKey && document.activeElement === items[items.length - 1]) { event.preventDefault(); items[0].focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; chapterTrigger.current?.focus() }
  }, [chapterOpen])

  const openProject = (card: ImmersiveCard, element: HTMLElement) => {
    if (!card.project || projectOpen) return
    previousFocus.current = element
    const rect = element.getBoundingClientRect()
    origin.current = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
    setFlipState(reducedMotion() ? null : Flip.getState(element))
    flushSync(() => setProjectOpen(card))
  }

  const scrollTo = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' })
  }

  const openActiveProject = () => {
    const element = document.querySelector<HTMLElement>('[data-flip-id="' + active.slug + '"]')
    if (element) openProject(active, element)
  }

  return (
    <main className="portfolio-root" ref={pageRef}>
      <div className="project-backdrop" aria-hidden="true">
        <div className="project-backdrop-image" ref={bgA} />
        <div className="project-backdrop-image" ref={bgB} />
        <div className="project-backdrop-veil" />
      </div>
      <header className="global-header">
        <a className="global-brand" href="/" onClick={scrollTo("top")}>JUNIOR NGWEJ <span>/ PORTFOLIO</span></a>
        <nav aria-label="Navigation principale">
          <a href="/" onClick={scrollTo("profil")}>Profil</a><a href="/" onClick={scrollTo("competences")}>Compétences</a><a href="/" onClick={scrollTo("all-projects")}>Projets</a><a href="/" onClick={scrollTo("contact")}>Contact</a>
        </nav>
        <span className="global-location">Lubumbashi, RDC</span>
      </header>

      <ProfilePortfolio />

      <section className="immersive-hero" id="top">
        <div className="project-intro">
          <p className="intro-label">Selected work <span>— 2026</span></p>
          <div className="project-title-clip">
            <h1 ref={titleRef} aria-live="polite" aria-atomic="true">
              {active.name.split(' ').map((word, index) => <span className="project-title-word" key={index}>{word}{' '}</span>)}
            </h1>
          </div>
          <p className="project-category">{active.category}</p>
          <p className="project-summary">{active.project?.summary ?? 'Présentation et contribution à confirmer.'}</p>
          <div className="project-intro-meta"><span>{active.status}</span><span>{String(activeIndex + 1).padStart(2, '0')} / 05</span></div>
          {active.project
            ? <button className="open-project-button" type="button" onClick={openActiveProject}>Découvrir le projet <span>↗</span></button>
            : <span className="project-unconfirmed">Détails non disponibles</span>}
          <p className="intro-hint">Défilez · Glissez · Utilisez les flèches</p>
        </div>
        <div className="project-stage-column" id="projects">
          <ImmersiveCarousel cards={immersiveCards} activeIndex={activeIndex} onActiveChange={setActiveIndex} onOpen={openProject} />
        </div>
      </section>

      <PortfolioArchive />

      <section className="portfolio-chapters" id="chapters">
        <div className="chapters-heading"><p className="intro-label">Beyond the projects</p><h2>Le parcours derrière<br />les interfaces.</h2></div>
        <div className="chapter-links">
          {chapters.map((chapter, index) => (
            <button key={chapter.id} type="button" onClick={event => { chapterTrigger.current = event.currentTarget; setChapterOpen(index) }}>
              <span>{chapter.eyebrow}</span><strong>{chapter.title}</strong><i>↗</i><small>{chapter.blurb}</small>
            </button>
          ))}
        </div>
      </section>

      <footer className="global-footer" id="contact">
        <div><p className="intro-label">A good challenge starts with a conversation.</p><a href="mailto:juniorngwej3@gmail.com">juniorngwej3@gmail.com ↗</a></div>
        <div><span>Lubumbashi, République démocratique du Congo</span><a href="https://github.com/Junior3658" target="_blank" rel="noreferrer">GitHub ↗</a></div>
        <p>© 2026 Junior Ngwej</p>
      </footer>

      {chapterOpen !== null && <div className="chapter-dialog" role="dialog" aria-modal="true" aria-label={chapters[chapterOpen].title} onMouseDown={event => { if (event.target === event.currentTarget) setChapterOpen(null) }}>
        <section className="chapter-dialog-panel">
          <button ref={closeChapterRef} className="chapter-dialog-close" onClick={() => setChapterOpen(null)}>Fermer ✕</button>
          <p className="intro-label">{chapters[chapterOpen].eyebrow}</p><h2>{chapters[chapterOpen].title}</h2>
          <Panel id={chapters[chapterOpen].id} />
        </section>
      </div>}
      {projectOpen && <ProjectReveal card={projectOpen} flipState={flipState} origin={origin.current} onClosed={() => { setProjectOpen(null); setFlipState(null); previousFocus.current?.focus() }} />}
    </main>
  )
}
