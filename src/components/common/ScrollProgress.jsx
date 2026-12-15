import { useRef } from 'react'
import { gsap, ScrollTrigger } from '../../animations/gsapSetup'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'

export default function ScrollProgress() {
  const barRef = useRef(null)

  useGSAPAnimation(() => {
    gsap.set(barRef.current, { scaleX: 0 })
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => gsap.set(barRef.current, { scaleX: self.progress }),
    })
  }, [])

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span className="scroll-progress__bar" ref={barRef} />
    </div>
  )
}
