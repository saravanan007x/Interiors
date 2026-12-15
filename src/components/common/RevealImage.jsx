import { refreshScrollTriggers } from '../../animations/scrollAnimations'

/** Image wrapped in a clip-reveal figure with lazy loading by default. */
export default function RevealImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  eager = false,
  parallax = true,
}) {
  return (
    <figure className={className} data-clip>
      <img
        src={src}
        alt={alt}
        className={imgClassName}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : undefined}
        data-parallax={parallax ? '' : undefined}
        onLoad={refreshScrollTriggers}
      />
    </figure>
  )
}
