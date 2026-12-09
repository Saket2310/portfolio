'use client'

import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode, type TouchEvent } from 'react'

export function HeroReveal({ children, portraitUrl }: { children: ReactNode; portraitUrl: string }) {
  const heroRef = useRef<HTMLElement>(null)
  const [revealed, setRevealed] = useState(false)

  function updateReveal(clientX: number, clientY: number) {
    if (!heroRef.current) return
    const bounds = heroRef.current.getBoundingClientRect()
    heroRef.current.style.setProperty('--reveal-x', `${clientX - bounds.left}px`)
    heroRef.current.style.setProperty('--reveal-y', `${clientY - bounds.top}px`)
    heroRef.current.dataset.pointerActive = 'true'
  }

  function moveReveal(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse') return
    updateReveal(event.clientX, event.clientY)
  }

  function touchReveal(event: TouchEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest('.reveal-control, .hero-actions')) return
    const touch = event.touches[0]
    if (!touch) return
    updateReveal(touch.clientX, touch.clientY)
  }

  function hidePointerReveal(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse') return
    if (heroRef.current) heroRef.current.dataset.pointerActive = 'false'
  }

  return (
    <section
      ref={heroRef}
      className="hero"
      id="home"
      onPointerMove={moveReveal}
      onPointerLeave={hidePointerReveal}
      onTouchStart={touchReveal}
      onTouchMove={touchReveal}
      data-revealed={revealed}
    >
      <div className="hero-image" aria-hidden="true" />
      <div className="hero-portrait" aria-hidden="true" style={{ backgroundImage: `url("${portraitUrl}")` } as CSSProperties} />
      {children}
      <div className="reveal-control">
        <span className="reveal-hint" aria-hidden="true">Move your cursor to reveal</span>
        <button type="button" className="reveal-button" aria-pressed={revealed} onClick={() => setRevealed(current => !current)}>
          <span className="reveal-button-dot" aria-hidden="true" />{revealed ? 'Show the mask' : 'Reveal my face'}
        </button>
      </div>
    </section>
  )
}
