import { useRef } from 'react'
import { concepts } from '../../data/content'
import {
  createRevealAnimations,
  createStoryAnimation,
} from '../../animations/scrollAnimations'
import { refreshScrollTriggers } from '../../animations/scrollAnimations'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'

export default function StorySection() {
  const rootRef = useRef(null)
  const pinRef = useRef(null)
  const progressRef = useRef(null)
  const mediaRefs = useRef([])
  const conceptRefs = useRef([])
  const stepRefs = useRef([])

  useGSAPAnimation(
    ({ scope }) => {
      createRevealAnimations(scope)
      return createStoryAnimation({
        section: scope,
        pin: pinRef.current,
        media: mediaRefs.current,
        concepts: conceptRefs.current,
        progressFill: progressRef.current,
        steps: stepRefs.current,
      })
    },
    [],
    rootRef,
  )

  return (
    <section className="story" ref={rootRef}>
      <div className="story__pin" ref={pinRef}>
        <div className="story__media" aria-hidden="true">
          {concepts.map((concept, index) => (
            <div
              className="story__media-item"
              key={concept.number}
              ref={(node) => {
                mediaRefs.current[index] = node
              }}
            >
              <img
                src={concept.image}
                alt=""
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                onLoad={refreshScrollTriggers}
              />
            </div>
          ))}
        </div>
        <div className="story__shade" aria-hidden="true" />

        <div className="story__content">
          <div className="story__top">
            <span>Design stories</span>
            <span className="story__counter">01 — 03</span>
          </div>

          <div className="story__bottom">
            <div className="story__concepts">
              {concepts.map((concept, index) => (
                <article
                  className="story__concept"
                  key={concept.number}
                  ref={(node) => {
                    conceptRefs.current[index] = node
                  }}
                >
                  <span className="story__concept-label">
                    <i aria-hidden="true" />
                    Concept {concept.number}
                  </span>
                  <h3 className="story__concept-title">{concept.title}</h3>
                  <p className="story__concept-desc">{concept.description}</p>
                </article>
              ))}
            </div>

            <div className="story__progress">
              <div className="story__progress-track">
                <span
                  className="story__progress-fill"
                  ref={progressRef}
                  aria-hidden="true"
                />
              </div>
              <div className="story__progress-steps">
                {concepts.map((concept, index) => (
                  <span
                    key={concept.number}
                    className={index === 0 ? 'is-active' : ''}
                    ref={(node) => {
                      stepRefs.current[index] = node
                    }}
                  >
                    {concept.number} — {concept.title.split(' ')[0]}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="story__mobile">
        {concepts.map((concept) => (
          <article className="story__mobile-item" key={concept.number}>
            <img src={concept.image} alt={concept.title} loading="lazy" decoding="async" />
            <div className="story__mobile-copy">
              <span className="story__concept-label">
                <i aria-hidden="true" />
                Concept {concept.number}
              </span>
              <h3 className="display display--md">{concept.title}</h3>
              <p className="body-copy body-copy--light">
                {concept.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
