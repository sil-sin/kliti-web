'use client'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import {
  createContext,
  useContext,
  useRef,
  useState,
  useTransition,
  type ReactNode
} from 'react'

const BLADES = 6
const OPEN = 160
const ShutterContext = createContext<((href: string) => void) | null>(null)

export const useShutter = () => {
  const navigate = useContext(ShutterContext)
  if (!navigate)
    throw new Error('useShutter must be used inside ShutterProvider')
  return { navigate }
}

// Six half-planes rotated 60° apart leave a hexagonal aperture whose size is the blades' distance from the centre
const Iris = ({ onClosed }: { onClosed: () => void }) => (
  <svg
    aria-hidden
    viewBox="-100 -100 200 200"
    preserveAspectRatio="xMidYMid slice"
    className="pointer-events-none fixed inset-0 z-[60] size-full"
  >
    <motion.g
      initial={{ rotate: 0 }}
      animate={{ rotate: 30 }}
      exit={{ rotate: 0 }}
      transition={{ duration: 0.25, ease: 'easeIn' }}
    >
      {Array.from({ length: BLADES }, (_, i) => (
        <g key={i} transform={`rotate(${(360 / BLADES) * i})`}>
          <motion.rect
            x={-200}
            width={400}
            height={300}
            className="fill-primary stroke-primary-light"
            strokeWidth={1.5}
            initial={{ y: OPEN }}
            animate={{ y: 0, transition: { duration: 0.25, ease: 'easeIn' } }}
            exit={{ y: OPEN, transition: { duration: 0.3, ease: 'easeOut' } }}
            onAnimationComplete={(definition) =>
              i === 0 && (definition as { y?: number }).y === 0 && onClosed()
            }
          />
        </g>
      ))}
    </motion.g>
  </svg>
)

export const ShutterProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter()
  const still = useReducedMotion()
  const [closing, setClosing] = useState(false)
  const [pending, startTransition] = useTransition()
  const target = useRef('')
  const from = useRef('')

  const push = () =>
    startTransition(() => {
      setClosing(false)
      // The user went elsewhere (Back, another link) while the iris closed
      if (location.href === from.current)
        router.push(target.current, { scroll: false })
    })

  const navigate = (href: string) => {
    target.current = href
    from.current = location.href
    if (still || pending) return push()
    setClosing(true)
  }

  return (
    <ShutterContext.Provider value={navigate}>
      {children}
      <AnimatePresence>
        {(closing || pending) && <Iris key="iris" onClosed={push} />}
      </AnimatePresence>
    </ShutterContext.Provider>
  )
}
