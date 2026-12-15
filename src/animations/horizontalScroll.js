import { gsap } from './gsapSetup'

/**
 * Pinned horizontal gallery on desktop with subtle inner-image parallax;
 * native snap-scrolling row with live progress sync on tablet & mobile.
 */
export function createHorizontalScroll({ section, pin, viewport, track, progress }) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    if (progress) gsap.set(progress, { scaleX: 1 })
    return () => {}
  }

  const mm = gsap.matchMedia()

  mm.add('(min-width: 901px)', () => {
    const distance = () => Math.max(0, track.scrollWidth - pin.clientWidth)
    const cardImages = track.querySelectorAll('.h-card__media img')

    gsap.set(cardImages, { scale: 1.1, xPercent: -4 })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${distance() + window.innerHeight * 0.35}`,
        pin,
        scrub: 0.85,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    })

    tl.to(track, { x: () => -distance(), ease: 'none' }, 0)
    if (progress) {
      tl.to(progress, { scaleX: 1, ease: 'none' }, 0)
    }
    if (cardImages.length) {
      tl.to(cardImages, { xPercent: 4, ease: 'none' }, 0)
    }

    return () => {
      tl.scrollTrigger?.kill()
      tl.kill()
      gsap.set(track, { clearProps: 'transform' })
      if (progress) gsap.set(progress, { clearProps: 'transform' })
      gsap.set(cardImages, { clearProps: 'transform' })
    }
  })

  mm.add('(max-width: 900px)', () => {
    if (!viewport || !progress) return () => {}

    const syncMobileProgress = () => {
      const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth)
      const ratio = Math.min(1, Math.max(0.08, viewport.scrollLeft / maxScroll))
      gsap.set(progress, { scaleX: ratio })
    }

    syncMobileProgress()
    viewport.addEventListener('scroll', syncMobileProgress, { passive: true })
    window.addEventListener('resize', syncMobileProgress, { passive: true })

    return () => {
      viewport.removeEventListener('scroll', syncMobileProgress)
      window.removeEventListener('resize', syncMobileProgress)
      gsap.set(progress, { clearProps: 'transform' })
    }
  })

  return () => mm.revert()
}
