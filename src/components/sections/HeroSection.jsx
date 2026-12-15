import { useRef } from 'react'
import { ArrowDown, ArrowUpRight } from '../../assets/icons'
import { images } from '../../assets/images'
import { createHeroAnimation } from '../../animations/heroAnimations'
import { refreshScrollTriggers } from '../../animations/scrollAnimations'
import MagneticButton from '../common/MagneticButton'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'
import { useLenis } from '../../hooks/useLenis'

export default function HeroSection() {
  const rootRef = useRef(null)
  const mediaRef = useRef(null)
  const imageRef = useRef(null)
  const titleRef = useRef(null)
  const toplineRef = useRef(null)
  const supportRef = useRef(null)
  const actionsRef = useRef(null)
  const scrollHintRef = useRef(null)
  const indexRef = useRef(null)
  const { scrollTo } = useLenis()

  useGSAPAnimation(
    () =>
      createHeroAnimation({
        root: rootRef.current,
        media: mediaRef.current,
        image: imageRef.current,
        title: titleRef.current,
        topline: toplineRef.current,
        support: supportRef.current,
        actions: actionsRef.current,
        scrollHint: scrollHintRef.current,
        indexEl: indexRef.current,
      }),
    [],
    rootRef,
  )

  const go = (target) => (event) => {
    event.preventDefault()
    scrollTo(target, { duration: 1.6 })
  }

  return (
    <section className="hero" id="top" ref={rootRef}>
      <div className="hero__media" ref={mediaRef}>
        <img
          ref={imageRef}
          className="hero__img"
          src={images.hero}
          alt="A sunlit contemporary living room with layered natural materials"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          onLoad={refreshScrollTriggers}
        />
      </div>
      <div className="hero__overlay" aria-hidden="true" />

      <div className="hero__content container">
        <div className="hero__topline" ref={toplineRef}>
          <span>Interior Architecture Studio</span>
          <i aria-hidden="true" />
          <span>Est. 2014</span>
        </div>

        <h1 className="display display--hero hero__title" data-split ref={titleRef}>
          <span className="block">Spaces that</span>
          <span className="block">
            feel like <em>home.</em>
          </span>
        </h1>

        <div className="hero__lower">
          <p className="body-copy hero__support" ref={supportRef}>
            We design thoughtful spaces that bring architecture, comfort, and
            everyday living together.
          </p>

          <div className="hero__actions" ref={actionsRef}>
            <MagneticButton
              href="#work"
              onClick={go('#work')}
              className="btn--light"
              data-cursor="Explore"
            >
              Explore our work
              <ArrowUpRight className="btn__arrow" size={15} strokeWidth={1.5} />
            </MagneticButton>
            <MagneticButton
              href="#contact"
              onClick={go('#contact')}
              className="btn--light"
              data-cursor="Talk to us"
            >
              Start a project
              <ArrowUpRight className="btn__arrow" size={15} strokeWidth={1.5} />
            </MagneticButton>
          </div>
        </div>
      </div>

      <div className="hero__scroll" ref={scrollHintRef} aria-hidden="true">
        <i />
        <span>Scroll to explore</span>
        <ArrowDown size={12} strokeWidth={1.5} />
      </div>
      <div className="hero__index" ref={indexRef} aria-hidden="true">
        01 / 09
      </div>
    </section>
  )
}
