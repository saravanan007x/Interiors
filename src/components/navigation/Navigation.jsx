import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '../../animations/gsapSetup'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'
import { useLenis } from '../../hooks/useLenis'
import { navLinks } from '../../data/content'
import MenuOverlay from './MenuOverlay'

const menuLinks = [{ label: 'Home', target: '#top' }, ...navLinks]

export default function Navigation() {
  const rootRef = useRef(null)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollTo, stop, start } = useLenis()

  useGSAPAnimation(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const items = rootRef.current?.querySelectorAll(
      '.nav__logo, .nav__link, .nav__cta, .nav__toggle',
    )
    if (items?.length && !reduce) {
      gsap.fromTo(
        items,
        { autoAlpha: 0, y: -16 },
        { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.065, delay: 0.12 },
      )
    }

    let last = false
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const next = self.scroll() > 60
        if (next !== last) {
          last = next
          setScrolled(next)
        }
      },
    })
  }, [], rootRef)

  useEffect(() => {
    if (open) stop()
    else start()
  }, [open, stop, start])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const navigate = useCallback(
    (target) => {
      setOpen(false)
      // Lenis is stopped while the menu is open — resume before scrolling.
      start()
      requestAnimationFrame(() => scrollTo(target, { duration: 1.5 }))
    },
    [scrollTo, start],
  )

  const handleAnchor = (event, target) => {
    event.preventDefault()
    navigate(target)
  }

  const classes = [
    'nav',
    scrolled && !open ? 'nav--scrolled' : '',
    open ? 'nav--menu-open' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <header className={classes} ref={rootRef}>
        <a
          className="nav__logo"
          href="#top"
          onClick={(event) => handleAnchor(event, '#top')}
          aria-label="AARA — back to top"
        >
          <span className="nav__logo-name">AARA</span>
          <span className="nav__logo-sub">Interior Architecture</span>
        </a>

        <nav className="nav__links" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <a
              key={link.target}
              className="nav__link"
              href={link.target}
              onClick={(event) => handleAnchor(event, link.target)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          className="nav__cta"
          href="#contact"
          onClick={(event) => handleAnchor(event, '#contact')}
        >
          Let&apos;s talk
          <span className="nav__cta-dot" aria-hidden="true" />
        </a>

        <button
          type="button"
          className={`nav__toggle ${open ? 'nav__toggle--open' : ''}`}
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <span className="nav__toggle-bars" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </header>

      <div id="site-menu">
        <MenuOverlay open={open} links={menuLinks} onNavigate={navigate} />
      </div>
    </>
  )
}
