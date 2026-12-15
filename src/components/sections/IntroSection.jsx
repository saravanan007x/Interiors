import { useRef } from 'react'
import { images } from '../../assets/images'
import {
  createClipAnimations,
  createParallaxAnimations,
  createRevealAnimations,
  createSplitHeadings,
  refreshScrollTriggers,
} from '../../animations/scrollAnimations'
import RevealImage from '../common/RevealImage'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'

export default function IntroSection() {
  const rootRef = useRef(null)

  useGSAPAnimation(
    ({ scope }) => {
      createRevealAnimations(scope)
      createClipAnimations(scope)
      createParallaxAnimations(scope)
      const cleanupSplitHeadings = createSplitHeadings(scope)

      // The intro image can finish loading before this effect creates its
      // ScrollTriggers. Refresh once after setup so above-the-fold reveals
      // do not remain hidden until the user scrolls.
      refreshScrollTriggers(0)

      return cleanupSplitHeadings
    },
    [],
    rootRef,
  )

  return (
    <section className="section intro" id="studio" ref={rootRef}>
      <div className="container">
        <div className="intro__grid">
          <h2 className="display display--xl intro__headline" data-split>
            <span className="block">Beyond interiors.</span>
            <span className="block">
              We create <em>experiences.</em>
            </span>
          </h2>
        </div>

        <div className="intro__body">
          <div className="intro__media-wrap">
            <RevealImage
              className="intro__media"
              src={images.intro}
              alt="Warm minimalist living space with sculptural furniture and natural light"
            />
            <div className="intro__caption" data-reveal>
              <span>01 — Living, considered</span>
              <span>Mumbai · 2025</span>
            </div>
          </div>

          <div className="intro__aside">
            <span className="eyebrow" data-reveal>
              Our philosophy
            </span>
            <p className="body-copy text-pretty" data-reveal>
              A home is never just a room. It is the quiet morning light, the
              texture of a wall under your hand, the way a space holds a
              conversation — and the way it lets you be entirely yourself.
            </p>
            <p className="body-copy text-pretty" data-reveal>
              We work slowly and deliberately, shaping architecture, material
              and atmosphere into homes that feel effortless long after the
              last detail is placed.
            </p>
            <div className="intro__signature" data-reveal>
              <i aria-hidden="true" />
              AARA Studio
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
