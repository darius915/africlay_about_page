import { howItWorks } from '../../data/content'
import { Card } from '../ui/Card'
import { IconChip } from '../ui/IconChip'
import { RevealGroup, RevealItem } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function HowItWorks() {
  return (
    <Section id="how-it-works" className="bg-cream">
      <RevealGroup>
        <RevealItem>
          <SectionHeading
            eyebrow={howItWorks.eyebrow}
            heading={howItWorks.heading}
            align="center"
          />
        </RevealItem>

        <div className="relative mt-12">
          <div
            className="absolute left-[12%] right-[12%] top-[76px] hidden h-px bg-line lg:block"
            aria-hidden="true"
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {howItWorks.steps.map((step, index) => (
              <RevealItem key={step.title}>
                <Card className="relative h-full">
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-sm font-bold text-ink">
                      {index + 1}
                    </span>
                    <IconChip icon={step.icon} />
                  </div>
                  <h3 className="text-xl font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-muted">
                    {step.description}
                  </p>
                </Card>
              </RevealItem>
            ))}
          </div>
        </div>
      </RevealGroup>
    </Section>
  )
}
