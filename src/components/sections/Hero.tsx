import { motion, useReducedMotion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { hero } from '../../data/content'
import { AfricaTradeMap } from '../motifs/AfricaTradeMap'
import { IconChip } from '../ui/IconChip'
import { StoreBadge } from '../ui/StoreBadge'

const heroContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const heroItem: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

export function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <header className="relative overflow-hidden bg-cream pt-14 md:pt-16">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 opacity-40 lg:hidden">
        <AfricaTradeMap />
      </div>
      <div className="mx-auto grid max-w-container items-center gap-10 px-5 pb-12 pt-10 sm:px-8 md:pb-16 md:pt-14 lg:grid-cols-[1fr_0.9fr] lg:px-10 lg:pb-20">
        <motion.div
          className="relative z-10 max-w-3xl"
          variants={reduceMotion ? undefined : heroContainer}
          initial={reduceMotion ? false : 'hidden'}
          animate={reduceMotion ? undefined : 'show'}
        >
          <h1 className="text-[40px] font-bold leading-[1.05] text-ink md:text-[72px]">
            {hero.headline.map((line, index) => (
              <motion.span
                key={line}
                className={`block ${index === hero.headline.length - 1 ? 'text-primary' : ''}`}
                variants={reduceMotion ? undefined : heroItem}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="mt-6 max-w-2xl text-base leading-7 text-muted md:text-lg"
            variants={reduceMotion ? undefined : heroItem}
          >
            {hero.subhead}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            variants={reduceMotion ? undefined : heroItem}
          >
            <StoreBadge platform="google" />
            <StoreBadge platform="apple" />
          </motion.div>

          <motion.div
            className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3"
            variants={reduceMotion ? undefined : heroItem}
          >
            {hero.trustIndicators.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3 rounded-pill bg-white/80 px-3 py-2 text-sm font-medium text-ink shadow-sm"
              >
                <IconChip icon={item.icon} className="h-9 w-9" />
                <span>{item.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="relative z-0 hidden lg:block"
          variants={reduceMotion ? undefined : heroItem}
          initial={reduceMotion ? false : 'hidden'}
          animate={reduceMotion ? undefined : 'show'}
        >
          <AfricaTradeMap />
        </motion.div>
      </div>
    </header>
  )
}
