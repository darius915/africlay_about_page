import { motion, useReducedMotion } from 'framer-motion'

const routes = [
  {
    d: 'M186 250 C230 220 290 210 340 252',
    className: 'text-secondary',
  },
  {
    d: 'M172 274 C218 334 278 410 322 500',
    className: 'text-primary',
  },
  {
    d: 'M340 252 C372 322 362 414 322 500',
    className: 'text-secondary',
  },
  {
    d: 'M150 268 C210 250 285 245 340 252',
    className: 'text-primary',
  },
] as const

const nodes = [
  { label: 'Lagos', x: 186, y: 250 },
  { label: 'Accra', x: 150, y: 268 },
  { label: 'Nairobi', x: 340, y: 252 },
  { label: 'Cape Town', x: 322, y: 500 },
] as const

export function AfricaTradeMap() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="relative mx-auto aspect-[0.92] w-full max-w-[560px] text-primary">
      <svg
        viewBox="0 0 520 565"
        role="img"
        aria-label="Stylized trade routes connecting African cities"
        className="h-full w-full overflow-visible"
      >
        <motion.path
          d="M253 40 C212 52 187 82 174 123 C159 124 144 132 136 146 C122 171 133 199 117 224 C99 252 89 280 99 311 C111 350 139 369 147 401 C154 431 168 451 195 458 C217 464 236 483 246 516 C253 539 273 550 294 539 C326 523 333 488 346 461 C360 431 391 413 395 381 C400 337 432 317 425 275 C418 232 393 213 378 181 C365 153 373 126 353 102 C329 73 291 56 253 40 Z"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="4"
          opacity="0.28"
          vectorEffect="non-scaling-stroke"
          initial={reduceMotion ? false : { opacity: 0, pathLength: 0 }}
          animate={
            reduceMotion ? undefined : { opacity: 0.28, pathLength: 1 }
          }
          transition={{ duration: 1.1, ease: 'easeInOut', delay: 0.6 }}
        />
        <path
          d="M134 144 C165 151 183 167 193 193 M246 516 C275 499 300 492 328 500 M378 181 C350 192 324 191 300 176"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="2"
          opacity="0.18"
          vectorEffect="non-scaling-stroke"
        />

        {routes.map((route, index) => (
          <motion.path
            key={route.d}
            d={route.d}
            className={route.className}
            fill="none"
            stroke="currentColor"
            strokeDasharray="8 10"
            strokeLinecap="round"
            strokeWidth="3"
            opacity="0.5"
            vectorEffect="non-scaling-stroke"
            initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
            animate={
              reduceMotion ? undefined : { pathLength: 1, opacity: 0.5 }
            }
            transition={{
              duration: 1,
              ease: 'easeInOut',
              delay: 1 + index * 0.12,
            }}
          />
        ))}

        {nodes.map((node, index) => (
          <g key={node.label} aria-hidden="true">
            <motion.circle
              cx={node.x}
              cy={node.y}
              r="15"
              className="fill-secondary"
              opacity="0.13"
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              animate={
                reduceMotion
                  ? undefined
                  : { scale: [1, 1.08, 1], opacity: [0.1, 0.2, 0.1] }
              }
              transition={{
                duration: 2.5,
                ease: 'easeInOut',
                repeat: Number.POSITIVE_INFINITY,
                delay: index * 0.25,
              }}
            />
            <motion.circle
              cx={node.x}
              cy={node.y}
              r="6"
              className="fill-primary"
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
              animate={reduceMotion ? undefined : { scale: [1, 1.08, 1] }}
              transition={{
                duration: 2.5,
                ease: 'easeInOut',
                repeat: Number.POSITIVE_INFINITY,
                delay: index * 0.25,
              }}
            />
            <circle
              cx={node.x}
              cy={node.y}
              r="2.5"
              className="fill-cream"
            />
          </g>
        ))}
      </svg>
    </div>
  )
}
