import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import type { PointerEvent, KeyboardEvent } from 'react'
import { gsap } from 'gsap'
import type { ImmersiveCard } from '../data/immersive'

type Props = {
  cards: ImmersiveCard[]
  activeIndex: number
  onActiveChange: (index: number) => void
  onOpen: (card: ImmersiveCard, element: HTMLElement) => void
}
type DragState = {
  active: boolean
  startX: number
  lastX: number
  previousX: number
  lastTime: number
  previousTime: number
  startPosition: number
  moved: boolean
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function ImmersiveCarousel({ cards, activeIndex, onActiveChange, onOpen }: Props) {
  const stageRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([])
  const innerRefs = useRef<(HTMLSpanElement | null)[]>([])
  const imageRefs = useRef<(HTMLImageElement | null)[]>([])
  const position = useRef({ value: 0 })
  const activeRef = useRef(activeIndex)
  const drag = useRef<DragState>({
    active: false, startX: 0, lastX: 0, previousX: 0,
    lastTime: 0, previousTime: 0, startPosition: 0, moved: false,
  })
  const suppressClick = useRef(false)
  const lastInteraction = useRef(0)
  const wheelTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const stepSize = useCallback(() => {
    const width = cardRefs.current[0]?.getBoundingClientRect().width || 300
    const viewport = window.innerWidth
    return width * (viewport <= 650 ? 0.78 : viewport <= 1000 ? 0.66 : 0.70)
  }, [])

  const render = useCallback(() => {
    const value = position.current.value
    const mobile = window.innerWidth <= 650
    cardRefs.current.forEach((card, index) => {
      if (!card) return
      const distance = index - value
      const absolute = Math.abs(distance)
      const scale = absolute < 1
        ? 1 - absolute * 0.18
        : absolute < 2
          ? 0.82 - (absolute - 1) * 0.14
          : Math.max(0.52, 0.68 - (absolute - 2) * 0.08)
      const x = distance * stepSize()
      const z = -absolute * (mobile ? 85 : 145)
      const rotation = clamp(-distance * (mobile ? 20 : 29), -62, 62)
      const opacity = absolute < 1
        ? 1 - absolute * 0.14
        : absolute < 2.55
          ? 0.86 - (absolute - 1) * 0.22
          : 0
      card.style.transform = 'translate3d(' + x + 'px,0,' + z + 'px) rotateY(' + rotation + 'deg) scale(' + scale + ')'
      card.style.opacity = String(opacity)
      card.style.zIndex = String(100 - Math.round(absolute * 10))
      card.style.pointerEvents = opacity < 0.12 ? 'none' : 'auto'
      card.setAttribute('aria-pressed', String(Math.round(value) === index))
    })
    const nearest = clamp(Math.round(value), 0, cards.length - 1)
    if (nearest !== activeRef.current) {
      activeRef.current = nearest
      onActiveChange(nearest)
    }
  }, [cards.length, onActiveChange, stepSize])

  const animateTo = useCallback((index: number, duration = 0.72) => {
    gsap.killTweensOf(position.current)
    gsap.to(position.current, {
      value: clamp(index, 0, cards.length - 1),
      duration: reducedMotion() ? 0 : duration,
      ease: 'power3.out',
      overwrite: true,
      onUpdate: render,
      onComplete: render,
    })
  }, [cards.length, render])

  useLayoutEffect(() => {
    position.current.value = activeIndex
    activeRef.current = activeIndex
    render()
    const resize = () => render()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [render])

  useEffect(() => {
    if (Math.round(position.current.value) !== activeIndex) animateTo(activeIndex)
  }, [activeIndex, animateTo])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    if (reducedMotion() || connection?.saveData) return
    let visible = true
    const observer = new IntersectionObserver(entries => { visible = entries[0]?.isIntersecting ?? false }, { threshold: 0.35 })
    observer.observe(stage)
    const timer = window.setInterval(() => {
      const finePointerHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches && stage.matches(':hover')
      if (!visible || document.hidden || drag.current.active || finePointerHover || stage.contains(document.activeElement)) return
      if (Date.now() - lastInteraction.current < 6000) return
      animateTo((Math.round(position.current.value) + 1) % cards.length, 0.85)
    }, 3000)
    return () => { window.clearInterval(timer); observer.disconnect() }
  }, [animateTo, cards.length])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const onWheel = (event: WheelEvent) => {
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
      const next = clamp(position.current.value + delta / 620, 0, cards.length - 1)
      if (Math.abs(next - position.current.value) < 0.0001) return
      event.preventDefault()
      gsap.to(position.current, {
        value: next,
        duration: reducedMotion() ? 0 : 0.48,
        ease: 'power2.out',
        overwrite: true,
        onUpdate: render,
      })
      if (wheelTimer.current) clearTimeout(wheelTimer.current)
      wheelTimer.current = setTimeout(() => animateTo(Math.round(position.current.value), 0.62), 130)
    }
    stage.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      stage.removeEventListener('wheel', onWheel)
      if (wheelTimer.current) clearTimeout(wheelTimer.current)
    }
  }, [animateTo, cards.length, render])

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    lastInteraction.current = Date.now()
    if (event.pointerType === 'mouse' && event.button !== 0) return
    gsap.killTweensOf(position.current)
    const now = performance.now()
    drag.current = {
      active: true,
      startX: event.clientX,
      lastX: event.clientX,
      previousX: event.clientX,
      lastTime: now,
      previousTime: now,
      startPosition: position.current.value,
      moved: false,
    }
    const target = event.target as HTMLElement
    const captureTarget = target.closest('button.project-card') as HTMLElement | null
    ;(captureTarget || event.currentTarget).setPointerCapture(event.pointerId)
  }

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return
    const delta = event.clientX - drag.current.startX
    if (Math.abs(delta) > 5) drag.current.moved = true
    position.current.value = clamp(drag.current.startPosition - delta / stepSize(), 0, cards.length - 1)
    drag.current.previousX = drag.current.lastX
    drag.current.previousTime = drag.current.lastTime
    drag.current.lastX = event.clientX
    drag.current.lastTime = performance.now()
    render()
  }

  const onPointerUp = () => {
    if (!drag.current.active) return
    const elapsed = Math.max(1, drag.current.lastTime - drag.current.previousTime)
    const velocity = (drag.current.lastX - drag.current.previousX) / elapsed
    const projected = clamp(position.current.value - (velocity * 180) / stepSize(), 0, cards.length - 1)
    if (drag.current.moved) {
      suppressClick.current = true
      window.setTimeout(() => { suppressClick.current = false }, 180)
    }
    drag.current.active = false
    animateTo(Math.round(projected), 0.78)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    lastInteraction.current = Date.now()
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault()
      animateTo(Math.round(position.current.value) + (event.key === 'ArrowRight' ? 1 : -1))
    } else if (event.key === 'Home') {
      event.preventDefault()
      animateTo(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      animateTo(cards.length - 1)
    } else if (event.key === 'Enter' && event.target === stageRef.current) {
      const card = cards[activeRef.current]
      const element = cardRefs.current[activeRef.current]
      if (card && element) onOpen(card, element)
    }
  }

  const tilt = (event: PointerEvent<HTMLButtonElement>, index: number) => {
    if (reducedMotion() || event.pointerType !== 'mouse' || index !== activeRef.current) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width * 2 - 1
    const y = (event.clientY - rect.top) / rect.height * 2 - 1
    const inner = innerRefs.current[index]
    const image = imageRefs.current[index]
    if (inner) gsap.to(inner, { rotateX: -y * 3.5, rotateY: x * 4.5, duration: 0.24, ease: 'power2.out', overwrite: true })
    if (image) gsap.to(image, { x: -x * 7, y: -y * 7, scale: 1.045, duration: 0.28, ease: 'power2.out', overwrite: true })
  }

  const resetTilt = (index: number) => {
    const inner = innerRefs.current[index]
    const image = imageRefs.current[index]
    if (reducedMotion()) {
      if (inner) gsap.set(inner, { rotateX: 0, rotateY: 0 })
      if (image) gsap.set(image, { x: 0, y: 0, scale: 1 })
      return
    }
    if (inner) gsap.to(inner, { rotateX: 0, rotateY: 0, duration: 0.38, ease: 'power2.out' })
    if (image) gsap.to(image, { x: 0, y: 0, scale: 1, duration: 0.42, ease: 'power2.out' })
  }

  return (
    <div className="immersive-carousel">
      <div
        className="carousel-stage"
        ref={stageRef}
        role="group"
        aria-roledescription="carrousel"
        aria-label="Projets. Utilisez les flèches gauche et droite pour naviguer."
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        {cards.map((card, index) => (
          <button
            className="project-card"
            key={card.slug}
            ref={element => { cardRefs.current[index] = element }}
            data-flip-id={card.slug}
            type="button"
            aria-label={card.name + ', ' + card.status + '. ' + (activeIndex === index ? 'Projet actif' : 'Sélectionner le projet')}
            aria-pressed={activeIndex === index}
            onClick={event => {
              if (suppressClick.current) { event.preventDefault(); return }
              animateTo(index, 0.48)
              if (card.project) {
                const element = event.currentTarget
                window.setTimeout(() => onOpen(card, element), reducedMotion() ? 0 : 520)
              }
            }}
            onPointerMove={event => tilt(event, index)}
            onPointerLeave={() => resetTilt(index)}
          >
            <span className="project-card-inner" ref={element => { innerRefs.current[index] = element }}>
              <img
                className="project-card-image"
                ref={element => { imageRefs.current[index] = element }}
                src={import.meta.env.BASE_URL + card.image}
                alt={'Aperçu de l’interface de ' + card.name + ', données de démonstration'}
                loading={Math.abs(index - activeIndex) < 1 ? 'eager' : 'lazy'}
                draggable={false}
              />
              <span className="project-card-shade" />
              <span className="project-card-caption">
                <span className="project-card-category">{card.category}</span>
                <span className="project-card-caption-note">Aperçu de l’interface</span>
                <strong>{card.name}</strong>
                <span className="project-card-status">{card.status}</span>
              </span>
              <span className="project-card-open" aria-hidden="true">↗</span>
            </span>
          </button>
        ))}
      </div>
      <div className="carousel-controls">
        <div className="carousel-thumbnails" role="group" aria-label="Choisir un projet">
          {cards.map((card, index) => (
            <button
              key={card.slug}
              type="button"
              className={'carousel-thumb ' + (activeIndex === index ? 'is-active' : '')}
              aria-label={'Afficher ' + card.name}
              aria-pressed={activeIndex === index}
              onClick={() => animateTo(index)}
            >
              <img src={import.meta.env.BASE_URL + card.image} alt="" loading="lazy" />
            </button>
          ))}
        </div>
        <div className="carousel-arrows" role="group" aria-label="Navigation des projets">
          <button type="button" aria-label="Projet précédent" onClick={() => animateTo(activeIndex - 1)}>←</button>
          <span aria-live="polite">{String(activeIndex + 1).padStart(2, '0')} / {String(cards.length).padStart(2, '0')}</span>
          <button type="button" aria-label="Projet suivant" onClick={() => animateTo(activeIndex + 1)}>→</button>
        </div>
      </div>
    </div>
  )
}
