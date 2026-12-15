import { useRef } from 'react'
import { Plus } from '../../assets/icons'
import { processSteps } from '../../data/content'
import {
  createProcessAnimations,
  createRevealAnimations,
  createSplitHeadings,
} from '../../animations/scrollAnimations'
import SectionHeading from '../common/SectionHeading'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'

export default function ProcessSection() {
  const rootRef = useRef(null)

  useGSAPAnimation(
    ({ scope }) => {
      createRevealAnimations(scope)
      createProcessAnimations(scope)
      return createSplitHeadings(scope)
    },
    [],
    rootRef,
  )

  return (
    <section className="section" id="approach" ref={rootRef}>
      <div className="container">
        <div className="process__head">
          <span className="eyebrow" data-reveal>
            Our process
          </span>
          <SectionHeading lines={['From vision to reality.']} />
        </div>

        <div className="process__list">
          {processSteps.map((step) => (
            <article className="process-row" key={step.number}>
              <span className="process-row__num">{step.number}</span>
              <h3 className="process-row__title">{step.title}</h3>
              <p className="process-row__desc">{step.description}</p>
              <Plus
                className="process-row__icon"
                size={22}
                strokeWidth={1}
                aria-hidden="true"
              />
              <svg
                className="process-row__line"
                viewBox="0 0 100 1"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <line x1="0" y1="0.5" x2="100" y2="0.5" pathLength="1" />
              </svg>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
