'use client'

import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'

export function HeroReveal({ children, portraitUrl }: { children: ReactNode; portraitUrl: string }) {
  const heroRef = useRef<HTMLElement>(null)
  const [revealed, setRevealed] = useState(false)

  function moveReveal(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse' || !heroRef.current) return
    const bounds = heroRef.current.getBoundingClientRect()
    heroRef.current.style.setProperty('--reveal-x', `${event.clientX - bounds.left}px`)
    heroRef.current.style.setProperty('--reveal-y', `${event.clientY - bounds.top}px`)
    heroRef.current.dataset.pointerActive = 'true'
  }

  function hidePointerReveal() {
    if (heroRef.current) heroRef.current.dataset.pointerActive = 'false'
  }

  return (
    <section ref={heroRef} className="hero" id="home" onPointerMove={moveReveal} onPointerLeave={hidePointerReveal} data-revealed={revealed}>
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
