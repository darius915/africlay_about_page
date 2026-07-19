import { finalCta } from '../../data/content'
import { RevealGroup, RevealItem } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { StoreBadge } from '../ui/StoreBadge'

export function FinalCTA() {
  return (
    <Section id="download" className="bg-primary-deep">
      <RevealGroup className="mx-auto max-w-4xl text-center">
        <RevealItem>
          <h2 className="text-[28px] font-bold leading-tight text-cream md:text-[44px]">
            {finalCta.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-cream/80 md:text-lg">
            {finalCta.subtext}
          </p>
        </RevealItem>
        <RevealItem className="mt-8 flex flex-wrap justify-center gap-3">
          <StoreBadge platform="google" className="border-cream/25" />
          <StoreBadge platform="apple" className="border-cream/25" />
        </RevealItem>
        <RevealItem>
          <p className="mt-6 text-sm font-semibold text-cream/75">
            {finalCta.supportingText}
          </p>
        </RevealItem>
      </RevealGroup>
    </Section>
  )
}
