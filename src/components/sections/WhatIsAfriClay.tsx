import { whatIsAfriClay } from '../../data/content'
import { IconChip } from '../ui/IconChip'
import { RevealGroup, RevealItem } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function WhatIsAfriClay() {
  return (
    <Section id="about" className="bg-white">
      <RevealGroup className="grid items-center gap-10 lg:grid-cols-[0.85fr_1fr]">
        <RevealItem>
          <div className="relative mx-auto grid max-w-md grid-cols-2 gap-4 rounded-card border border-line bg-cream p-5 shadow-sm">
            <div className="rounded-card bg-white p-5 shadow-sm">
              <IconChip icon="shoppingBag" tone="secondary" />
              <div className="mt-8 h-3 w-24 rounded-pill bg-line" />
              <div className="mt-3 h-3 w-16 rounded-pill bg-primary-tint" />
            </div>
            <div className="mt-8 rounded-card bg-white p-5 shadow-sm">
              <IconChip icon="store" />
              <div className="mt-8 h-3 w-20 rounded-pill bg-line" />
              <div className="mt-3 h-3 w-24 rounded-pill bg-secondary-tint" />
            </div>
            <div className="rounded-card bg-white p-5 shadow-sm">
              <IconChip icon="handshake" />
              <div className="mt-8 h-3 w-24 rounded-pill bg-line" />
              <div className="mt-3 h-3 w-14 rounded-pill bg-primary-tint" />
            </div>
            <div className="mt-8 rounded-card bg-white p-5 shadow-sm">
              <IconChip icon="shield" tone="secondary" />
              <div className="mt-8 h-3 w-16 rounded-pill bg-line" />
              <div className="mt-3 h-3 w-24 rounded-pill bg-primary-tint" />
            </div>
          </div>
        </RevealItem>

        <RevealItem>
          <SectionHeading
            eyebrow={whatIsAfriClay.eyebrow}
            heading={whatIsAfriClay.heading}
          />
          <div className="mt-6 space-y-5 text-base leading-7 text-muted md:text-lg">
            {whatIsAfriClay.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </RevealItem>
      </RevealGroup>
    </Section>
  )
}
