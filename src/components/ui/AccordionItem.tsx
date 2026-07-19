import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

type AccordionItemProps = {
  id: string
  question: string
  answer: string
  isOpen: boolean
  onToggle: () => void
}

export function AccordionItem({
  id,
  question,
  answer,
  isOpen,
  onToggle,
}: AccordionItemProps) {
  const reduceMotion = useReducedMotion()
  const panelId = `${id}-panel`
  const triggerId = `${id}-trigger`

  return (
    <div className="border-b border-line">
      <button
        id={triggerId}
        type="button"
        className="flex min-h-14 w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-ink md:text-lg"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span>{question}</span>
        <motion.span
          animate={reduceMotion ? undefined : { rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-tint text-primary"
          aria-hidden="true"
        >
          <ChevronDown className="h-5 w-5" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={triggerId}
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={reduceMotion ? undefined : { height: 'auto', opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-3xl pb-6 text-base leading-7 text-muted">
              {answer}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
