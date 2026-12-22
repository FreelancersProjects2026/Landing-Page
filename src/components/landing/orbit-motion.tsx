'use client'

import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { revealServices, smoothWheel } from './smooth-scroll'

function animateMedia(image: HTMLImageElement) {
  const trigger = image.parentElement
  gsap
    .timeline({
      scrollTrigger: {
        trigger,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.45,
      },
    })
    .fromTo(image, { scale: 0.8 }, { scale: 1, duration: 0.4 })
    .to(image, { opacity: 0.2, duration: 0.3 }, 0.7)
}

export function OrbitMotion() {
  useGSAP(() => {
    if (!window.matchMedia) return
    gsap.registerPlugin(ScrollTrigger)
    const media = gsap.matchMedia()
    media.add(
      '(pointer: fine) and (prefers-reduced-motion: no-preference)',
      smoothWheel,
    )
    media.add(
      '(min-width: 64rem) and (prefers-reduced-motion: no-preference)',
      () => {
        const intro = document.querySelector<HTMLElement>('.project-intro')
        const list = document.querySelector<HTMLElement>('.project-list')
        if (!intro || !list) return
        const travel = () =>
          innerHeight < intro.clientHeight + 100
            ? 0
            : Math.max(0, list.clientHeight - intro.clientHeight)
        const follow = gsap.fromTo(
          intro,
          { y: 0 },
          {
            y: travel,
            ease: 'none',
            scrollTrigger: {
              trigger: list,
              start: () =>
                `top ${Math.min(140, innerHeight - intro.clientHeight)}px`,
              end: () => `+=${Math.max(1, travel())}`,
              scrub: 0.32,
              invalidateOnRefresh: true,
            },
          },
        )
        const observer = new ResizeObserver(() =>
          follow.scrollTrigger?.refresh(),
        )
        observer.observe(list)
        observer.observe(intro)
        return () => observer.disconnect()
      },
    )
    media.add('(prefers-reduced-motion: no-preference)', () => {
      revealServices()
      gsap.from('.team-initial', {
        scrollTrigger: {
          trigger: '.team-lineup',
          start: 'top 90%',
          once: true,
        },
        y: 18,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.1,
      })
      gsap.fromTo(
        '[data-word]',
        { opacity: 0.1 },
        {
          opacity: 1,
          stagger: 0.15,
          scrollTrigger: {
            trigger: '#como-trabajamos-titulo',
            start: 'top 85%',
            end: 'bottom 55%',
            scrub: true,
          },
        },
      )
      document
        .querySelectorAll<HTMLImageElement>(
          'main section:not(#inicio) img, footer img',
        )
        .forEach(animateMedia)
    })
    return () => media.revert()
  })
  return null
}
