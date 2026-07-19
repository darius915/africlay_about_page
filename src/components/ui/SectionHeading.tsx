type SectionHeadingProps = {
  eyebrow?: string
  heading: string
  subtext?: string
  align?: 'left' | 'center'
  invert?: boolean
  className?: string
}

export function SectionHeading({
  eyebrow,
  heading,
  subtext,
  align = 'left',
  invert = false,
  className = '',
}: SectionHeadingProps) {
  const isCenter = align === 'center'

  return (
    <div
      className={`${isCenter ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}
    >
      {eyebrow ? (
        <p
          className={`mb-3 text-[13px] font-semibold uppercase ${invert ? 'text-cream/75' : 'text-primary'}`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`text-[28px] font-bold leading-tight md:text-[44px] ${invert ? 'text-cream' : 'text-ink'}`}
      >
        {heading}
      </h2>
      {subtext ? (
        <p
          className={`mt-4 text-base leading-7 md:text-lg ${invert ? 'text-cream/80' : 'text-muted'}`}
        >
          {subtext}
        </p>
      ) : null}
    </div>
  )
}
