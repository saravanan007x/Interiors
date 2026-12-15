import { gsap, SplitText } from './gsapSetup'

const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * The opening choreography: camera push-in, masked line-by-line type reveal,
 * supporting details, and gentle scroll-linked parallax on the hero photograph.
 */
export function createHeroAnimation({
  root,
  media,
  image,
  title,
  topline,
  support,
  actions,
  scrollHint,
  indexEl,
}) {
  if (reducedMotion()) {
    gsap.set([title, topline, support, actions, scrollHint, indexEl].filter(Boolean), {
      autoAlpha: 1,
      clearProps: 'transform',
    })
    return () => {}
  }

  const isDesktop = window.matchMedia('(min-width: 901px)').matches

  const split = new SplitText(title, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'split-line',
  })

  gsap.set(title, { autoAlpha: 1 })

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

  tl.fromTo(
    image,
    { scale: isDesktop ? 1.15 : 1.09 },
    { scale: 1, duration: isDesktop ? 2.1 : 1.6, ease: 'power2.out' },
    0,
  )
    .fromTo(
      split.lines,
      { yPercent: 112, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: isDesktop ? 1.4 : 1.1,
        stagger: 0.13,
        ease: 'power4.out',
      },
      0.28,
    )
    .fromTo(
      topline,
      { autoAlpha: 0, y: 14 },
      { autoAlpha: 1, y: 0, duration: 0.85 },
      0.68,
    )
    .fromTo(
      support,
      { autoAlpha: 0, y: 24 },
      { autoAlpha: 1, y: 0, duration: 1.0 },
      0.84,
    )
    .fromTo(
      actions?.children?.length ? actions.children : actions,
      { autoAlpha: 0, y: 20 },
      { autoAlpha: 1, y: 0, duration: 0.95, stagger: 0.12 },
      0.96,
    )

  const chrome = [scrollHint, indexEl].filter(Boolean)
  if (chrome.length) {
    tl.fromTo(
      chrome,
      { autoAlpha: 0, y: 10 },
      { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.1 },
      1.15,
    )
  }

  gsap.to(media, {
    yPercent: isDesktop ? 13 : 6,
    ease: 'none',
    scrollTrigger: {
      trigger: root,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  })

  return () => split.revert()
}
