import { useRef } from 'react'
import { ArrowUpRight, AtSign } from '../../assets/icons'
import {
  createFooterWordmarkAnimation,
  createRevealAnimations,
  createSplitHeadings,
} from '../../animations/scrollAnimations'
import MagneticButton from '../common/MagneticButton'
import { useGSAPAnimation } from '../../hooks/useGSAPAnimation'
import { useLenis } from '../../hooks/useLenis'

const CURRENT_YEAR = new Date().getFullYear()

export default function ContactSection() {
  const rootRef = useRef(null)
  const { scrollTo } = useLenis()

  useGSAPAnimation(
    ({ scope }) => {
      createRevealAnimations(scope)
      createFooterWordmarkAnimation(scope)
      return createSplitHeadings(scope)
    },
    [],
    rootRef,
  )

  return (
    <section className="contact" id="contact" ref={rootRef}>
      <div className="container">
        <span className="eyebrow" data-reveal>
          Begin a conversation
        </span>

        <h2 className="display display--xl contact__title" data-split>
          <span className="block">Let&apos;s create</span>
          <span className="block">
            something <em>meaningful.</em>
          </span>
        </h2>

        <div className="contact__intro">
          <p className="body-copy" data-reveal>
            Your dream space begins with a conversation.
          </p>
          <MagneticButton
            href="mailto:studio@aara.design?subject=New%20project%20enquiry"
            className="btn--light btn--solid"
            data-cursor="Email us"
          >
            Start your project
            <ArrowUpRight className="btn__arrow" size={15} strokeWidth={1.5} />
          </MagneticButton>
        </div>

        <div className="contact__details">
          <div data-reveal data-reveal-delay="0">
            <span className="contact__detail-label">Email</span>
            <a className="contact__detail-value" href="mailto:studio@aara.design">
              studio@aara.design
            </a>
          </div>
          <div data-reveal data-reveal-delay="0.08">
            <span className="contact__detail-label">Telephone</span>
            <a className="contact__detail-value" href="tel:+912249912040">
              +91 22 4991 2040
            </a>
          </div>
          <div data-reveal data-reveal-delay="0.16">
            <span className="contact__detail-label">Studio</span>
            <span className="contact__detail-value">
              Mumbai, India
              <small>Colaba · Andheri West</small>
            </span>
          </div>
          <div data-reveal data-reveal-delay="0.24">
            <span className="contact__detail-label">Follow</span>
            <a
              className="contact__detail-value"
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
              <AtSign size={15} strokeWidth={1.4} style={{ display: 'inline', marginLeft: 8 }} />
            </a>
          </div>
        </div>

        <footer className="footer">
          <span className="footer__wordmark">
            AARA
          </span>
          <div className="footer__bottom">
            <span>© {CURRENT_YEAR} AARA Studio</span>
            <span>Interior architecture &amp; design</span>
            <a
              href="#top"
              onClick={(event) => {
                event.preventDefault()
                scrollTo('#top', { duration: 1.8 })
              }}
            >
              Back to top ↑
            </a>
          </div>
        </footer>
      </div>
    </section>
  )
}
