import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../../data/content'
import { Button } from '../ui/Button'

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setIsOpen(false)

  return (
    <motion.nav
      className={`sticky top-0 z-50 border-b transition duration-200 ${
        isScrolled || isOpen
          ? 'border-line/80 bg-cream/95 shadow-sm backdrop-blur'
          : 'border-transparent bg-transparent'
      }`}
      initial={false}
    >
      <div className="mx-auto flex h-20 max-w-container items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#"
          className="text-xl font-bold text-primary transition hover:text-primary-dark"
          aria-label="AfriClay home"
          onClick={closeMenu}
        >
          AfriClay
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-sm font-medium text-ink transition hover:text-primary"
            >
              {link.label}
              <span className="absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-primary transition group-hover:scale-x-100" />
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <Button href="#download">Download App</Button>
        </div>

        <button
          type="button"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary-tint text-primary lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            className="border-t border-line bg-cream px-5 py-5 shadow-sm lg:hidden"
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={reduceMotion ? undefined : { height: 'auto', opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mx-auto flex max-w-container flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="min-h-11 rounded-card px-3 py-3 text-base font-semibold text-ink transition hover:bg-primary-tint hover:text-primary"
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              ))}
              <Button
                href="#download"
                className="mt-2 w-full"
                onClick={closeMenu}
              >
                Download App
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.nav>
  )
}
