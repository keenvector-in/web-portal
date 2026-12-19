import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)
export { gsap, ScrollTrigger }

// Fonts change line breaks after first paint; re-measure every trigger once they are in.
if (typeof document !== 'undefined' && document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh())

/** A ref for a section root. Restyle 2026-12-19: the site has no scroll-built motion, so sections
 * render in their final state; this stays only so section markup keeps its ref. */
export function useScrollScene<T extends HTMLElement>() {
  return useRef<T>(null)
}

let lenis: Lenis | null = null

/** Lenis for mouse wheels only (touch, keyboard and reduced motion scroll natively), on GSAP's ticker. */
export function useSmoothScroll() {
  useEffect(() => {
    if (!matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const l = new Lenis({ lerp: 0.12 })
    lenis = l
    l.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => l.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      l.destroy()
      lenis = null
    }
  }, [])
}

/** Scroll to a section by id (the hash router owns `#…`, so nav links call this instead). */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) lenis.scrollTo(el, { offset: -80 })
  else el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}
