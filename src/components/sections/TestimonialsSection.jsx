import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from '../../assets/icons'
import { testimonials } from '../../data/content'
import { gsap } from '../../animations/gsapSetup'
import {
  createRevealAnimations,
  createSplitHeadings,
} from '../../animations/scrollAnimations'
import SectionHeading from '../common/SectionHeading'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'

export default function TestimonialsSection() {
  const rootRef = useRef(null)
  const itemsRef = useRef([])
  const directionRef = useRef(1)
  const pausedRef = useRef(false)
  const [active, setActive] = useState(0)
  const total = testimonials.length

  useGSAPAnimation(
    ({ scope }) => {
      createRevealAnimations(scope)
      return createSplitHeadings(scope)
    },
    [],
    rootRef,
  )

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (pausedRef.current) return
      directionRef.current = 1
      setActive((current) => (current + 1) % total)
    }, 6500)
    return () => window.clearInterval(interval)
  }, [total])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dir = directionRef.current

    itemsRef.current.forEach((el, index) => {
      if (!el) return
      gsap.killTweensOf(el)
      if (reduce) {
        gsap.set(el, { autoAlpha: index === active ? 1 : 0, y: 0 })
        return
      }
      if (index === active) {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: dir >= 0 ? 24 : -24 },
          { autoAlpha: 1, y: 0, duration: 0.75, delay: 0.14, ease: 'power3.out' },
        )
      } else {
        gsap.to(el, {
          autoAlpha: 0,
          y: dir >= 0 ? -16 : 16,
          duration: 0.3,
          ease: 'power2.in',
        })
      }
    })
  }, [active])

  const change = (direction) => {
    directionRef.current = direction
    setActive((current) => (current + direction + total) % total)
  }

  const goTo = (index) => {
    directionRef.current = index >= active ? 1 : -1
    setActive(index)
  }

  return (
    <section
      className="section section--taupe"
      ref={rootRef}
      onMouseEnter={() => {
        pausedRef.current = true
      }}
      onMouseLeave={() => {
        pausedRef.current = false
      }}
    >
      <div className="container">
        <div className="testimonials__head">
          <SectionHeading
            eyebrow="Words from our clients"
            lines={['A space that', 'feels like us.']}
          />
        </div>

        <div className="testimonials__stage" aria-live="polite">
          {testimonials.map((testimonial, index) => (
            <figure
              className={`testimonial ${index === active ? 'is-active' : ''}`}
              key={testimonial.name}
              ref={(node) => {
                itemsRef.current[index] = node
              }}
            >
              <blockquote className="testimonial__quote">
                {testimonial.quote}
              </blockquote>
              <figcaption className="testimonial__author">
                <strong>{testimonial.name}</strong>
                <span>{testimonial.project}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="testimonials__controls">
          <div className="testimonials__dots">
            {testimonials.map((testimonial, index) => (
              <button
                type="button"
                key={testimonial.name}
                className={index === active ? 'is-active' : ''}
                onClick={() => goTo(index)}
                aria-label={`Show testimonial ${index + 1}`}
                aria-current={index === active}
              />
            ))}
          </div>
          <div className="testimonials__nav">
            <button type="button" onClick={() => change(-1)} aria-label="Previous testimonial">
              <ArrowLeft size={16} strokeWidth={1.4} />
            </button>
            <button type="button" onClick={() => change(1)} aria-label="Next testimonial">
              <ArrowRight size={16} strokeWidth={1.4} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
