import { useRef } from 'react'
import { ArrowUpRight } from '../../assets/icons'
import { projects } from '../../data/content'
import {
  createClipAnimations,
  createRevealAnimations,
  createSplitHeadings,
} from '../../animations/scrollAnimations'
import { refreshScrollTriggers } from '../../animations/scrollAnimations'
import SectionHeading from '../common/SectionHeading'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'
import { useLenis } from '../../hooks/useLenis'

export default function ProjectsSection() {
  const rootRef = useRef(null)
  const { scrollTo } = useLenis()

  useGSAPAnimation(
    ({ scope }) => {
      createRevealAnimations(scope)
      createClipAnimations(scope)
      return createSplitHeadings(scope)
    },
    [],
    rootRef,
  )

  return (
    <section className="section projects" id="work" ref={rootRef}>
      <div className="container">
        <div className="projects__head">
          <SectionHeading
            eyebrow="Selected work"
            lines={["Spaces we've", 'brought to life.']}
          />
          <p className="body-copy projects__head-note" data-reveal>
            A collection of homes shaped around the people who live in them —
            each one a study in light, material and quiet restraint.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project) => (
            <a
              className="project-card"
              href="#contact"
              key={project.name}
              data-cursor="View"
              onClick={(event) => {
                event.preventDefault()
                scrollTo('#contact', { duration: 1.5 })
              }}
            >
              <figure className="project-card__media" data-clip>
                <img
                  src={project.image}
                  alt={`${project.name} — ${project.location}`}
                  loading="lazy"
                  decoding="async"
                  onLoad={refreshScrollTriggers}
                />
                <span className="project-card__view">
                  View project
                  <ArrowUpRight size={13} strokeWidth={1.5} />
                </span>
              </figure>
              <div className="project-card__meta" data-reveal>
                <div>
                  <h3 className="project-card__title">{project.name}</h3>
                  <p className="project-card__sub">
                    {project.location} &nbsp;—&nbsp; {project.category}
                  </p>
                </div>
                <span className="project-card__year">{project.year}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
