import type { ReactNode } from 'react'

type SectionProps = {
  id?: string
  className?: string
  innerClassName?: string
  children: ReactNode
}

export function Section({
  id,
  className = 'bg-cream',
  innerClassName = '',
  children,
}: SectionProps) {
  return (
    <section id={id} className={`py-16 md:py-24 ${className}`}>
      <div
        className={`mx-auto w-full max-w-container px-5 sm:px-8 lg:px-10 ${innerClassName}`}
      >
        {children}
      </div>
    </section>
  )
}
