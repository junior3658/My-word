import { useEffect, useLayoutEffect, useRef } from 'react'
import type { CSSProperties, KeyboardEvent } from 'react'
import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'
import type { ImmersiveCard } from '../data/immersive'

type FlipSnapshot = ReturnType<typeof Flip.getState>
type Props = {
  card: ImmersiveCard
  flipState: FlipSnapshot | null
  origin: { x: number; y: number }
  onClosed: () => void
}

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const luminance = (hex: string) => {
  const rgb = hex.replace('#', '').match(/.{2}/g)!.map(value => parseInt(value, 16) / 255)
  const linear = rgb.map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
  return .2126 * linear[0] + .7152 * linear[1] + .0722 * linear[2]
}
const buttonInk = (accent: string) => {
  const light = luminance(accent)
  const ratio = (a: number, b: number) => (Math.max(a, b) + .05) / (Math.min(a, b) + .05)
  return ratio(light, 1) >= ratio(light, .005) ? '#FFFFFF' : '#101010'
}

export default function ProjectReveal({ card, flipState, origin, onClosed }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)
  const project = card.project

  useLayoutEffect(() => {
    const overlay = overlayRef.current
    const target = cardRef.current
    if (!overlay || !target) return
    overlay.focus()
    if (reducedMotion()) {
      gsap.set(overlay, { clipPath: 'none' })
      closeRef.current?.focus()
      return
    }

    overlay.focus()
    const radius = Math.hypot(window.innerWidth, window.innerHeight) * 1.2
    const timeline = gsap.timeline({ onComplete: () => closeRef.current?.focus(), onReverseComplete: onClosed })
    if (flipState) {
      const flipTween = Flip.from(flipState, {
        targets: target,
        duration: .84,
        ease: 'power3.inOut',
        absolute: true,
        scale: true,
        prune: true,
      })
      timeline.add(flipTween, 0)
    }
    timeline.fromTo(
      overlay,
      { clipPath: 'circle(0px at ' + origin.x + 'px ' + origin.y + 'px)' },
      { clipPath: 'circle(' + radius + 'px at ' + origin.x + 'px ' + origin.y + 'px)', duration: .84, ease: 'power3.inOut' },
      0,
    )
    timeline.fromTo('.reveal-title-word', { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .5, stagger: .045, ease: 'power3.out' }, .45)
    timelineRef.current = timeline
    return () => { timeline.kill(); timelineRef.current = null }
  }, [])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const close = () => {
    if (reducedMotion()) onClosed()
    else timelineRef.current?.reverse()
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      close()
      return
    }
    if (event.key !== 'Tab' || !overlayRef.current) return
    const focusable = Array.from(overlayRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'))
    if (!focusable.length) return
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
  }

  return (
    <div className="project-reveal" ref={overlayRef} role="dialog" aria-modal="true" aria-label={'Étude de cas : ' + card.name} tabIndex={-1} onKeyDown={onKeyDown}>
      <article
        className="project-reveal-card"
        ref={cardRef}
        data-flip-id={card.slug}
        style={{
          '--bg': card.theme.bg,
          '--fg': card.theme.fg,
          '--accent': card.theme.accent,
          '--accent-ink': buttonInk(card.theme.accent),
          '--overlay': card.theme.overlay,
        } as CSSProperties}
      >
        <div className="project-reveal-image">
          <img src={import.meta.env.BASE_URL + card.image} alt={'Aperçu de l’interface de ' + card.name + ', données de démonstration'} />
        </div>
        <div className="project-reveal-veil" />
        <header className="project-reveal-header">
          <a href="/" onClick={event => { event.preventDefault(); close() }}>JUNIOR NGWEJ <span>/ PORTFOLIO</span></a>
          <button ref={closeRef} type="button" onClick={close}>Fermer <b>✕</b></button>
        </header>
        <div className="project-reveal-content">
          <p className="project-reveal-category">{card.category}</p>
          <h2>{card.name.split(' ').map((word, index) => <span className="reveal-title-word" key={index}>{word}{' '}</span>)}</h2>
          <p className="project-reveal-summary">{project?.summary}</p>
          <div className="project-reveal-meta">
            <span>{card.status}</span>
            <span>Aperçu de l’interface · données de démonstration</span>
          </div>
        </div>

        {project && <div className="project-detail-content">
          <figure className="project-detail-preview">
            <img src={import.meta.env.BASE_URL + card.image} alt={'Aperçu de l’interface de ' + card.name + ', données de démonstration'} />
            <figcaption>Aperçu de l’interface — cette capture contient des données de démonstration.</figcaption>
          </figure>

          <section className="project-detail-section">
            <p className="project-detail-label">01 / CONTEXTE</p>
            <h3>Le problème</h3>
            <p>{project.problem}</p>
          </section>
          <section className="project-detail-section">
            <p className="project-detail-label">02 / APPROCHE</p>
            <h3>La démarche</h3>
            <p>{project.approach}</p>
          </section>
          <section className="project-detail-section">
            <p className="project-detail-label">03 / AVANCEMENT</p>
            <h3>Fonctionnalités</h3>
            <ul className="project-feature-list">
              {project.features.map(feature => <li key={feature.label}><span>{feature.label}</span><em>{feature.state}</em></li>)}
            </ul>
          </section>
          <section className="project-detail-section">
            <p className="project-detail-label">04 / TECHNOLOGIES</p>
            <h3>Stack technique</h3>
            <ul className="project-tech-list">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
          </section>
          <section className="project-detail-section">
            <p className="project-detail-label">05 / CONTRIBUTION</p>
            <h3>Mon rôle</h3>
            <p>{project.contribution}</p>
          </section>
          <section className="project-detail-section">
            <p className="project-detail-label">06 / APPRENTISSAGE</p>
            <h3>Ce que j’en retiens</h3>
            <p>{project.learning}</p>
          </section>
          <div className="project-detail-end"><span>{card.name}</span><button type="button" onClick={close}>Revenir aux projets ↑</button></div>
        </div>}
      </article>
    </div>
  )
}
