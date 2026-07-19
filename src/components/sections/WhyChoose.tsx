import { whyChoose } from '../../data/content'
import { Card } from '../ui/Card'
import { IconChip } from '../ui/IconChip'
import { RevealGroup, RevealItem } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function WhyChoose() {
  return (
    <Section id="why-africlay" className="bg-primary-tint">
      <RevealGroup>
        <RevealItem>
          <SectionHeading
            eyebrow={whyChoose.eyebrow}
            heading={whyChoose.heading}
            align="center"
          />
        </RevealItem>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {whyChoose.features.map((feature, index) => (
            <RevealItem key={feature.title}>
              <Card className="h-full">
                <IconChip
                  icon={feature.icon}
                  tone={index % 3 === 1 ? 'secondary' : 'primary'}
                />
                <h3 className="mt-5 text-xl font-semibold text-ink">
                  {feature.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-muted">
                  {feature.description}
                </p>
              </Card>
            </RevealItem>
          ))}
        </div>
      </RevealGroup>
    </Section>
  )
}
