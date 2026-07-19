import { BriefcaseBusiness, Camera, MessageCircle, Users } from 'lucide-react'
import { footer, navLinks } from '../../data/content'

const socialIcons = {
  Instagram: Camera,
  'Twitter/X': MessageCircle,
  Facebook: Users,
  LinkedIn: BriefcaseBusiness,
} as const

export function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-primary-deep py-12 text-cream">
      <div className="mx-auto grid max-w-container gap-10 px-5 sm:px-8 md:grid-cols-[1.2fr_0.8fr_0.8fr_1fr] lg:px-10">
        <div>
          <a href="#" className="text-xl font-bold text-cream">
            AfriClay
          </a>
          <p className="mt-4 max-w-sm text-sm leading-6 text-cream/75">
            {footer.mission}
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-cream">
            {footer.quickLinksHeading}
          </h2>
          <ul className="mt-4 space-y-3">
            {navLinks
              .filter((link) => link.label !== 'Why AfriClay')
              .map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cream/70 transition hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-cream">
            {footer.legalHeading}
          </h2>
          <ul className="mt-4 space-y-3">
            {footer.legalLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className="text-sm text-cream/70 transition hover:text-cream"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold text-cream">Social</h2>
          <div className="mt-4 flex gap-3">
            {footer.socialLinks.map((link) => {
              const Icon = socialIcons[link]
              return (
                <a
                  key={link}
                  href="#"
                  aria-label={link}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/15 text-cream/75 transition hover:border-cream/35 hover:text-cream"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              )
            })}
          </div>
          <p className="mt-8 text-sm text-cream/65">{footer.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
