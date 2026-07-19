import { impact } from '../../data/content'
import { Card } from '../ui/Card'
import { IconChip } from '../ui/IconChip'
import { RevealGroup, RevealItem } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function Impact() {
  return (
    <Section className="bg-white">
      <RevealGroup>
        <RevealItem>
          <SectionHeading
            eyebrow={impact.eyebrow}
            heading={impact.heading}
            align="center"
          />
        </RevealItem>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {impact.highlights.map((item, index) => (
            <RevealItem key={item.title}>
              <Card className="h-full">
                <IconChip
                  icon={item.icon}
                  tone={index % 2 === 0 ? 'primary' : 'secondary'}
                />
                <h3 className="mt-5 text-xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-muted">
                  {item.description}
                </p>
              </Card>
            </RevealItem>
          ))}
        </div>
      </RevealGroup>
    </Section>
  )
}
