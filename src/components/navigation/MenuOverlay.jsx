import { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap } from '../../animations/gsapSetup'

export default function MenuOverlay({ open, links, onNavigate }) {
  const rootRef = useRef(null)
  const overlayRef = useRef(null)
  const linksRef = useRef([])
  const footRef = useRef(null)
  const timelineRef = useRef(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        paused: true,
        onReverseComplete: () => gsap.set(overlayRef.current, { visibility: 'hidden' }),
      })

      tl.set(overlayRef.current, { visibility: 'visible' })
        .fromTo(
          overlayRef.current,
          { clipPath: 'inset(0 0 100% 0)' },
          { clipPath: 'inset(0 0 0% 0)', duration: 0.95, ease: 'power4.inOut' },
        )
        .fromTo(
          linksRef.current,
          { yPercent: 120, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.075, ease: 'power4.out' },
          '-=0.55',
        )
        .fromTo(
          footRef.current,
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
          '-=0.5',
        )

      timelineRef.current = tl
    }, rootRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      gsap.set(overlayRef.current, {
        visibility: open ? 'visible' : 'hidden',
        clipPath: open ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)',
      })
      gsap.set(linksRef.current, { yPercent: 0, opacity: 1 })
      gsap.set(footRef.current, { y: 0, opacity: 1 })
      return
    }
    const tl = timelineRef.current
    if (!tl) return
    if (open) tl.play()
    else tl.reverse()
  }, [open])

  return (
    <div className="menu-overlay" ref={overlayRef} aria-hidden={!open}>
      <div className="menu-overlay__inner" ref={rootRef}>
        <ul className="menu-overlay__list">
          {links.map((link, index) => (
            <li className="menu-overlay__item" key={link.target}>
              <button
                type="button"
                className="menu-overlay__link"
                ref={(node) => {
                  linksRef.current[index] = node
                }}
                onClick={() => onNavigate(link.target)}
                tabIndex={open ? 0 : -1}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                {link.label}
              </button>
            </li>
          ))}
        </ul>
        <div className="menu-overlay__foot" ref={footRef}>
          <span>Mumbai · New Delhi · Bengaluru</span>
          <a href="mailto:studio@aara.design">studio@aara.design</a>
          <span>Interior Architecture &amp; Design</span>
        </div>
      </div>
    </div>
  )
}
