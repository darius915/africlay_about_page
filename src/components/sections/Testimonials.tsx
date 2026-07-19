import { testimonials } from '../../data/content'
import { Card } from '../ui/Card'
import { RevealGroup, RevealItem } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

export function Testimonials() {
  return (
    <Section className="bg-cream">
      <RevealGroup>
        <RevealItem>
          <SectionHeading
            eyebrow={testimonials.eyebrow}
            heading={testimonials.heading}
            align="center"
          />
        </RevealItem>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.items.map((item) => (
            <RevealItem key={item.name}>
              {/* PLACEHOLDER TESTIMONIAL — replace with a real customer quote before launch */}
              <Card className="flex h-full flex-col">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-tint text-sm font-bold text-primary">
                    {item.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-primary">
                      {item.role}
                    </p>
                    <h3 className="text-lg font-semibold text-ink">
                      {item.name}
                    </h3>
                    <p className="text-sm text-muted">{item.location}</p>
                  </div>
                </div>
                <p className="mt-6 text-base leading-7 text-muted">
                  “{item.quote}”
                </p>
              </Card>
            </RevealItem>
          ))}
        </div>
      </RevealGroup>
    </Section>
  )
}
