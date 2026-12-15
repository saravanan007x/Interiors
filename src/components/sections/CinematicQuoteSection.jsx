import { useRef } from 'react'
import { images } from '../../assets/images'
import {
  createCinematicImageAnimation,
  createSplitHeadings,
} from '../../animations/scrollAnimations'
import { refreshScrollTriggers } from '../../animations/scrollAnimations'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'

export default function CinematicQuoteSection() {
  const rootRef = useRef(null)
  const imageRef = useRef(null)

  useGSAPAnimation(
    ({ scope }) => {
      createCinematicImageAnimation({ root: scope, image: imageRef.current })
      return createSplitHeadings(scope)
    },
    [],
    rootRef,
  )

  return (
    <section className="quote" ref={rootRef}>
      <div className="quote__media">
        <img
          ref={imageRef}
          src={images.quote}
          alt="Atmospheric interior with sculptural lighting and warm architectural finishes"
          loading="lazy"
          decoding="async"
          onLoad={refreshScrollTriggers}
        />
      </div>
      <div className="quote__shade" aria-hidden="true" />
      <div className="quote__content">
        <h2 className="quote__text text-balance" data-split>
          <span className="block">Good design is not just seen.</span>
          <span className="block">It&apos;s felt.</span>
        </h2>
      </div>
      <span className="quote__tag">AARA — Interior Architecture</span>
    </section>
  )
}
