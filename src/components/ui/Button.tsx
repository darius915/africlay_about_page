import { motion, useReducedMotion } from 'framer-motion'
import type { HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

type ButtonProps = HTMLMotionProps<'a'> & {
  variant?: ButtonVariant
  children: ReactNode
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-cream shadow-md shadow-primary/20 hover:bg-primary-dark hover:shadow-lg',
  secondary:
    'bg-secondary text-ink shadow-md shadow-secondary/20 hover:bg-secondary-dark hover:shadow-lg',
  ghost:
    'bg-transparent text-primary hover:bg-primary-tint hover:text-primary-dark',
}

export function Button({
  variant = 'primary',
  className = '',
  children,
  href = '#download',
  ...props
}: ButtonProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.a
      href={href}
      className={`inline-flex min-h-11 items-center justify-center rounded-pill px-5 py-3 text-sm font-semibold transition duration-200 focus-visible:ring-4 focus-visible:ring-primary/20 ${variantClasses[variant]} ${className}`}
      whileHover={reduceMotion ? undefined : { scale: 1.03 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      {...props}
    >
      {children}
    </motion.a>
  )
}
