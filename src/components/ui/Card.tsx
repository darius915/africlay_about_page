import { motion, useReducedMotion } from 'framer-motion'
import type { HTMLMotionProps } from 'framer-motion'

type CardProps = HTMLMotionProps<'article'> & {
  hover?: boolean
}

export function Card({
  children,
  className = '',
  hover = true,
  ...props
}: CardProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      className={`rounded-card border border-line bg-white p-6 shadow-sm transition-shadow duration-200 ${className}`}
      whileHover={hover && !reduceMotion ? { y: -4 } : undefined}
      {...props}
    >
      {children}
    </motion.article>
  )
}
