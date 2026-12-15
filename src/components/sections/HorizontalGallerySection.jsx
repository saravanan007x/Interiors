import { useRef } from 'react'
import { galleryDetails } from '../../data/content'
import { createHorizontalScroll } from '../../animations/horizontalScroll'
import {
  createRevealAnimations,
  createSplitHeadings,
} from '../../animations/scrollAnimations'
import { refreshScrollTriggers } from '../../animations/scrollAnimations'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'

export default function HorizontalGallerySection() {
  const rootRef = useRef(null)
  const pinRef = useRef(null)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const progressRef = useRef(null)

  useGSAPAnimation(
    ({ scope }) => {
      const cleanupHorizontal = createHorizontalScroll({
        section: scope,
        pin: pinRef.current,
        viewport: viewportRef.current,
        track: trackRef.current,
        progress: progressRef.current,
      })
      createRevealAnimations(scope)
      const cleanupSplit = createSplitHeadings(scope)
      return () => {
        cleanupHorizontal?.()
        cleanupSplit?.()
      }
    },
    [],
    rootRef,
  )

  return (
    <section className="h-gallery" id="gallery" ref={rootRef}>
      <div className="h-gallery__pin" ref={pinRef}>
        <div className="h-gallery__head">
          <div>
            <span className="eyebrow" data-reveal>
              The details
            </span>
            <h2 className="display display--lg text-balance" data-split>
              Crafted with intention.
            </h2>
          </div>
          <p className="h-gallery__head-note">
            A closer look at the textures, spaces and small decisions that give
            a home its character.
          </p>
        </div>

        <div className="h-gallery__viewport" ref={viewportRef}>
          <div className="h-track" ref={trackRef}>
            {galleryDetails.map((detail) => (
              <figure className="h-card" key={detail.title} data-cursor="Detail">
                <div className="h-card__media">
                  <img
                    src={detail.image}
                    alt={detail.title}
                    loading="lazy"
                    decoding="async"
                    onLoad={refreshScrollTriggers}
                  />
                </div>
                <figcaption className="h-card__caption">
                  <strong>{detail.title}</strong>
                  <span>{detail.note}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="h-gallery__foot">
          <div className="h-gallery__progress" aria-hidden="true">
            <span ref={progressRef} />
          </div>
          <span className="h-gallery__hint">Scroll to explore &nbsp;→</span>
        </div>
      </div>
    </section>
  )
}
