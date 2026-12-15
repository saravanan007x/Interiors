import { useCallback, useEffect, useMemo, useRef } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '../animations/gsapSetup'
import { LenisContext } from '../hooks/useLenis'
import CustomCursor from '../components/common/CustomCursor'
import ScrollProgress from '../components/common/ScrollProgress'
import Navigation from '../components/navigation/Navigation'

export default function MainLayout({ children }) {
  const lenisRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      duration: 1.15,
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.15,
      autoRaf: false,
    })
    lenisRef.current = lenis

    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    let resizeTimer
    const refresh = () => ScrollTrigger.refresh()
    const onResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(refresh, 180)
    }
    window.addEventListener('load', refresh)
    window.addEventListener('resize', onResize, { passive: true })
    document.fonts?.ready.then(refresh)

    return () => {
      window.clearTimeout(resizeTimer)
      window.removeEventListener('load', refresh)
      window.removeEventListener('resize', onResize)
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const scrollTo = useCallback((target, options = {}) => {
    const destination = target === '#top' ? 0 : target
    if (lenisRef.current) {
      lenisRef.current.scrollTo(destination, { duration: 1.5, ...options })
      return
    }
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth'
    if (typeof destination === 'number') {
      window.scrollTo({ top: destination, behavior })
    } else {
      document.querySelector(destination)?.scrollIntoView({ behavior })
    }
  }, [])

  const stop = useCallback(() => lenisRef.current?.stop(), [])
  const start = useCallback(() => lenisRef.current?.start(), [])

  const value = useMemo(
    () => ({ lenisRef, scrollTo, stop, start }),
    [scrollTo, stop, start],
  )

  return (
    <LenisContext.Provider value={value}>
      <ScrollProgress />
      <CustomCursor />
      <Navigation />
      <main id="main-content">{children}</main>
    </LenisContext.Provider>
  )
}
