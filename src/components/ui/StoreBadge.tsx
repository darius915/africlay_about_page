import { Download, Smartphone } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import type { HTMLMotionProps } from 'framer-motion'
import { storeBadges } from '../../data/content'

type StoreBadgeProps = HTMLMotionProps<'a'> & {
  platform: keyof typeof storeBadges
}

export function StoreBadge({
  platform,
  href = '#download',
  className = '',
  ...props
}: StoreBadgeProps) {
  const reduceMotion = useReducedMotion()
  const badge = storeBadges[platform]
  const Icon = platform === 'google' ? Smartphone : Download

  return (
    <motion.a
      href={href}
      aria-label={badge.ariaLabel}
      className={`inline-flex min-h-12 min-w-[154px] items-center gap-3 rounded-pill border border-cream/15 bg-primary-deep px-4 py-3 text-cream shadow-md transition duration-200 hover:shadow-lg focus-visible:ring-4 focus-visible:ring-primary/20 ${className}`}
      whileHover={reduceMotion ? undefined : { scale: 1.03 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      {...props}
    >
      {/* TODO: replace with official Google Play / App Store badge assets before launch */}
      <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="flex flex-col leading-none">
        <span className="text-[10px] font-semibold uppercase text-cream/70">
          {badge.eyebrow}
        </span>
        <span className="mt-1 text-[15px] font-bold">{badge.title}</span>
      </span>
    </motion.a>
  )
}
