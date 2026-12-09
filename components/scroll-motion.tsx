'use client'

import { useEffect } from 'react'

export function ScrollMotion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return

    const elements = document.querySelectorAll<HTMLElement>('.section-heading, .about-copy, .skill-card, .project-card, .contact-card')
    const hanger = document.querySelector<HTMLElement>('.profile-hanger')

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('motion-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' })

    const hangerObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('motion-visible')
          hangerObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.5 })

    elements.forEach(element => {
      element.classList.add('motion-prepared')
      observer.observe(element)
    })

    if (hanger) {
      hanger.classList.add('motion-prepared')
      hangerObserver.observe(hanger)
    }

    return () => {
      observer.disconnect()
      hangerObserver.disconnect()
      elements.forEach(element => element.classList.remove('motion-prepared', 'motion-visible'))
      hanger?.classList.remove('motion-prepared', 'motion-visible')
    }
  }, [])

  return null
}
