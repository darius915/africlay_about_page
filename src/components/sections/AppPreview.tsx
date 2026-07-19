import { appPreview } from '../../data/content'
import { RevealGroup, RevealItem } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SectionHeading } from '../ui/SectionHeading'

const phoneTransforms = [
  'lg:-rotate-6 lg:translate-y-6',
  'lg:z-10',
  'lg:rotate-6 lg:translate-y-6',
] as const

export function AppPreview() {
  return (
    <Section id="features" className="bg-cream">
      <RevealGroup>
        <RevealItem>
          <SectionHeading
            heading={appPreview.heading}
            subtext={appPreview.subtext}
            align="center"
          />
        </RevealItem>

        <div className="mt-12 flex flex-col items-center justify-center gap-6 md:flex-row md:gap-0">
          {appPreview.phones.map((phone, index) => (
            <RevealItem
              key={phone.title}
              className={`w-full max-w-[260px] md:-mx-4 ${phoneTransforms[index]}`}
            >
              <div className="mx-auto h-[430px] w-[220px] rounded-[2rem] border-[10px] border-ink bg-cream p-3 shadow-xl">
                <div className="mx-auto h-1.5 w-16 rounded-pill bg-ink/80" />
                <div className="mt-5 rounded-[1.35rem] bg-white p-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold text-ink">
                        {phone.title}
                      </p>
                      <p className="mt-1 text-xs text-muted">{phone.detail}</p>
                    </div>
                    <div className="h-9 w-9 rounded-full bg-primary-tint" />
                  </div>

                  <div className="mt-5 h-24 rounded-card bg-primary-tint p-4">
                    <div className="h-3 w-24 rounded-pill bg-primary/25" />
                    <div className="mt-3 h-3 w-32 rounded-pill bg-primary/15" />
                    <div className="mt-8 h-8 w-24 rounded-pill bg-secondary" />
                  </div>

                  <div className="mt-5 grid gap-3">
                    <div className="rounded-card border border-line p-3">
                      <div className="h-3 w-28 rounded-pill bg-ink/10" />
                      <div className="mt-3 h-3 w-20 rounded-pill bg-primary-tint" />
                    </div>
                    <div className="rounded-card border border-line p-3">
                      <div className="h-3 w-24 rounded-pill bg-ink/10" />
                      <div className="mt-3 h-3 w-28 rounded-pill bg-secondary-tint" />
                    </div>
                  </div>

                  <div className="mt-5 rounded-card bg-primary-deep p-4 text-cream">
                    <p className="text-xs font-semibold">{phone.label}</p>
                    <div className="mt-4 h-2 w-full rounded-pill bg-cream/20" />
                    <div className="mt-2 h-2 w-3/4 rounded-pill bg-cream/20" />
                  </div>
                </div>
              </div>
            </RevealItem>
          ))}
        </div>
      </RevealGroup>
    </Section>
  )
}
