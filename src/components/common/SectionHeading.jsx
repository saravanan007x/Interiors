/** Shared editorial section header with a masked, line-by-line heading. */
export default function SectionHeading({
  eyebrow,
  lines,
  className = '',
  size = 'lg',
  children,
}) {
  return (
    <div className={className}>
      {eyebrow && (
        <span className="eyebrow" data-reveal>
          {eyebrow}
        </span>
      )}
      <h2 className={`display display--${size} text-balance`} data-split>
        {lines.map((line, index) => (
          <span className="block" key={`${line}-${index}`}>
            {line}
          </span>
        ))}
      </h2>
      {children}
    </div>
  )
}
