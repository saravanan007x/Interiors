import { gsap, ScrollTrigger, SplitText } from './gsapSetup'

let refreshTimer
export function refreshScrollTriggers(delay = 140) {
  window.clearTimeout(refreshTimer)
  refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), delay)
}

const reducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const isMobileViewport = () =>
  window.matchMedia('(max-width: 900px)').matches

/** Generic upward content reveal, used on metadata, paragraphs and captions. */
export function createRevealAnimations(scope) {
  if (reducedMotion()) {
    gsap.set(gsap.utils.toArray('[data-reveal]', scope), {
      autoAlpha: 1,
      clearProps: 'transform',
    })
    return
  }

  const mobile = isMobileViewport()
  const yOffset = mobile ? 22 : 34

  gsap.utils.toArray('[data-reveal]', scope).forEach((el) => {
    // Skip elements inside a display:none branch (e.g. mobile fallback on desktop)
    if (el.offsetParent === null) return

    const delay = Number.parseFloat(el.getAttribute('data-reveal-delay') || '0') || 0

    gsap.fromTo(
      el,
      { autoAlpha: 0, y: yOffset },
      {
        autoAlpha: 1,
        y: 0,
        duration: mobile ? 0.85 : 1.05,
        delay,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
      },
    )
  })
}

/** Editorial image reveal: a moving clip mask plus a subtle counter-scale. */
export function createClipAnimations(scope) {
  if (reducedMotion()) {
    gsap.set(gsap.utils.toArray('[data-clip]', scope), {
      clipPath: 'inset(0 0 0% 0)',
    })
    return
  }

  const mobile = isMobileViewport()

  gsap.utils.toArray('[data-clip]', scope).forEach((figure) => {
    const image = figure.querySelector('img')
    gsap.fromTo(
      figure,
      { clipPath: 'inset(0 0 100% 0)' },
      {
        clipPath: 'inset(0 0 0% 0)',
        duration: mobile ? 1.15 : 1.45,
        ease: 'power3.inOut',
        scrollTrigger: { trigger: figure, start: 'top 88%', once: true },
      },
    )
    if (image) {
      gsap.fromTo(
        image,
        { scale: mobile ? 1.09 : 1.14 },
        {
          scale: 1,
          duration: mobile ? 1.35 : 1.75,
          ease: 'power2.out',
          // Let CSS hover transforms take over again on gallery cards.
          onComplete: () => {
            if (!image.hasAttribute('data-parallax')) {
              gsap.set(image, { clearProps: 'transform' })
            }
          },
          scrollTrigger: { trigger: figure, start: 'top 88%', once: true },
        },
      )
    }
  })
}

/** Masked line-by-line heading reveal with font- and resize-safe re-splitting. */
export function createSplitHeadings(scope) {
  if (reducedMotion()) {
    gsap.set(gsap.utils.toArray('[data-split]', scope), { autoAlpha: 1 })
    return () => {}
  }

  const mobile = isMobileViewport()

  const splits = gsap.utils.toArray('[data-split]', scope).map((el) => {
    let hasRevealed = false

    return new SplitText(el, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'split-line',
      autoSplit: true,
      onSplit: (self) => {
        gsap.set(el, { autoAlpha: 1 })

        if (hasRevealed) {
          gsap.set(self.lines, { yPercent: 0, opacity: 1 })
          return null
        }

        return gsap.fromTo(
          self.lines,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: mobile ? 1.0 : 1.25,
            stagger: 0.1,
            ease: 'power4.out',
            onStart: () => {
              hasRevealed = true
            },
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          },
        )
      },
    })
  })

  return () => splits.forEach((split) => split.revert())
}

/** Slow, scrubbed drift for images marked with data-parallax. */
export function createParallaxAnimations(scope) {
  if (reducedMotion()) return
  const mobile = isMobileViewport()
  const shift = mobile ? 2.5 : 5

  gsap.utils.toArray('[data-parallax]', scope).forEach((el) => {
    gsap.fromTo(
      el,
      { yPercent: -shift },
      {
        yPercent: shift,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement || el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      },
    )
  })
}

/**
 * Pinned, three-chapter design story on desktop with cinematic wipe & scale,
 * plus lightweight card reveals on mobile.
 */
export function createStoryAnimation({ section, pin, media, concepts, progressFill, steps }) {
  if (reducedMotion()) {
    gsap.set(media, { clipPath: 'inset(0 0 0% 0)' })
    gsap.set(concepts, { autoAlpha: 1, y: 0 })
    return () => {}
  }

  const mm = gsap.matchMedia()

  mm.add('(min-width: 901px)', () => {
    const mediaImgs = media.map((m) => m?.querySelector('img')).filter(Boolean)

    gsap.set(media, { clipPath: 'inset(0 0 100% 0)' })
    gsap.set(media[0], { clipPath: 'inset(0 0 0% 0)' })
    gsap.set(mediaImgs, { scale: 1.08 })
    gsap.set(mediaImgs[0], { scale: 1.02 })
    gsap.set(concepts, { autoAlpha: 0, y: 34 })
    gsap.set(concepts[0], { autoAlpha: 1, y: 0 })
    gsap.set(progressFill, { scaleX: 0 })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${window.innerHeight * 2.6}`,
        pin,
        scrub: 0.9,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const active = Math.min(
            concepts.length - 1,
            Math.floor(self.progress * concepts.length),
          )
          steps.forEach((step, index) => step?.classList.toggle('is-active', index === active))
        },
      },
    })

    for (let i = 0; i < concepts.length - 1; i += 1) {
      tl.to(
        media[i],
        { clipPath: 'inset(0 100% 0 0)', duration: 1, ease: 'power2.inOut' },
        i,
      )
        .fromTo(
          media[i + 1],
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', duration: 1, ease: 'power2.inOut' },
          i,
        )
        .to(
          mediaImgs[i + 1],
          { scale: 1.0, duration: 1, ease: 'power2.out' },
          i,
        )
        .to(
          concepts[i],
          { autoAlpha: 0, y: -24, duration: 0.42, ease: 'power2.in' },
          i,
        )
        .fromTo(
          concepts[i + 1],
          { autoAlpha: 0, y: 32 },
          { autoAlpha: 1, y: 0, duration: 0.58, ease: 'power2.out' },
          i + 0.4,
        )
        .to(
          progressFill,
          {
            scaleX: (i + 1) / (concepts.length - 1),
            duration: 1,
            ease: 'none',
          },
          i,
        )
    }

    tl.to(media, { yPercent: -5, duration: concepts.length - 1, ease: 'none' }, 0)

    return () => {
      tl.scrollTrigger?.kill()
      tl.kill()
      gsap.set(mediaImgs, { clearProps: 'transform' })
    }
  })

  mm.add('(max-width: 900px)', () => {
    const mobileItems = gsap.utils.toArray('.story__mobile-item', section)
    const tweens = []

    mobileItems.forEach((item) => {
      const img = item.querySelector('img')
      const copy = item.querySelector('.story__mobile-copy')
      if (img) {
        tweens.push(
          gsap.fromTo(
            img,
            { scale: 1.08 },
            {
              scale: 1,
              duration: 1.3,
              ease: 'power2.out',
              scrollTrigger: { trigger: item, start: 'top 88%', once: true },
            },
          ),
        )
      }
      if (copy) {
        tweens.push(
          gsap.fromTo(
            copy.children,
            { autoAlpha: 0, y: 20 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.85,
              stagger: 0.1,
              ease: 'power3.out',
              scrollTrigger: { trigger: item, start: 'top 82%', once: true },
            },
          ),
        )
      }
    })

    return () => {
      tweens.forEach((t) => {
        t.scrollTrigger?.kill()
        t.kill()
      })
    }
  })

  return () => mm.revert()
}

/** Process rows: staggered copy, SVG line drawing and active-step switching. */
export function createProcessAnimations(scope) {
  if (reducedMotion()) {
    gsap.utils.toArray('.process-row__line line', scope).forEach((line) => {
      gsap.set(line, { strokeDashoffset: 0 })
    })
    return
  }

  const mobile = isMobileViewport()
  const rows = gsap.utils.toArray('.process-row', scope)

  rows.forEach((row) => {
    const line = row.querySelector('.process-row__line line')
    if (line) {
      gsap.fromTo(
        line,
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          duration: mobile ? 1.15 : 1.5,
          ease: 'power2.inOut',
          scrollTrigger: { trigger: row, start: 'top 86%', once: true },
        },
      )
    }

    gsap.fromTo(
      row.querySelectorAll('.process-row__num, .process-row__title, .process-row__desc, .process-row__icon'),
      { autoAlpha: 0, y: mobile ? 20 : 30 },
      {
        autoAlpha: 1,
        y: 0,
        duration: mobile ? 0.85 : 1,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: { trigger: row, start: 'top 88%', once: true },
      },
    )

    ScrollTrigger.create({
      trigger: row,
      start: 'top 62%',
      end: 'bottom 42%',
      onToggle: (self) => row.classList.toggle('is-active', self.isActive),
    })
  })
}

/** Scrubbed scale + drift on the full-bleed cinematic photograph. */
export function createCinematicImageAnimation({ root, image }) {
  if (reducedMotion()) return
  const mobile = isMobileViewport()

  gsap.fromTo(
    image,
    { scale: mobile ? 1.09 : 1.16, yPercent: mobile ? -2 : -3.5 },
    {
      scale: 1,
      yPercent: mobile ? 2 : 3.5,
      ease: 'none',
      scrollTrigger: {
        trigger: root,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.9,
      },
    },
  )
}

/** Premium editorial reveal for the oversized footer wordmark. */
export function createFooterWordmarkAnimation(scope) {
  const wordmark = scope?.querySelector('.footer__wordmark')
  if (!wordmark) return

  if (reducedMotion()) {
    gsap.set(wordmark, { autoAlpha: 1, clearProps: 'transform' })
    return
  }

  gsap.fromTo(
    wordmark,
    { autoAlpha: 0, yPercent: 22, scale: 0.97 },
    {
      autoAlpha: 1,
      yPercent: 0,
      scale: 1,
      duration: 1.35,
      ease: 'power4.out',
      scrollTrigger: { trigger: wordmark, start: 'top 95%', once: true },
    },
  )
}
