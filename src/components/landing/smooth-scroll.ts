import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function smoothWheel() {
  const scroll = new Lenis({
    lerp: 0.125,
    anchors: true,
    allowNestedScroll: true,
  })
  const tick = (seconds: number) => scroll.raf(seconds * 1000)
  scroll.on('scroll', () => ScrollTrigger.update())
  gsap.ticker.add(tick)
  return () => {
    gsap.ticker.remove(tick)
    scroll.destroy()
  }
}

export function revealServices() {
  gsap.utils.toArray<HTMLElement>('.order-paper').forEach((art) => {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: art.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.45,
        },
      })
      .fromTo(
        art,
        { scale: 0.96, y: 16, opacity: 0.7 },
        {
          scale: 1,
          y: 0,
          opacity: 1,
          duration: 0.32,
          ease: 'power2.out',
        },
      )
  })
}
