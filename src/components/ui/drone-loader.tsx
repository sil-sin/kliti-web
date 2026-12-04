'use client'
import { motion, useReducedMotion } from 'framer-motion'

import { useI18n } from '@/components/locale-provider'

const rotors = [
  [14, 14],
  [66, 14],
  [14, 50],
  [66, 50]
]

const DroneLoader = () => {
  const { t } = useI18n()
  const still = useReducedMotion()

  return (
    <div
      role="status"
      className="slow-load flex min-h-[60svh] items-center justify-center text-primary"
    >
      <span className="sr-only">{t.loading}</span>
      <motion.svg
        aria-hidden
        viewBox="0 0 80 64"
        className="w-28"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        animate={still ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 2, ease: 'easeInOut', repeat: Infinity }}
      >
        <path d="M22 22 32 28M58 22 48 28M22 42 32 36M58 42 48 36" />
        <rect x="30" y="26" width="20" height="12" rx="4" />
        <circle cx="40" cy="44" r="2.5" />
        {rotors.map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="1.5" fill="currentColor" />
            <motion.path
              d={`M${cx - 11} ${cy}h22`}
              style={{ originX: `${cx}px`, originY: `${cy}px` }}
              animate={still ? undefined : { rotate: 360 }}
              transition={{ duration: 0.6, ease: 'linear', repeat: Infinity }}
            />
          </g>
        ))}
      </motion.svg>
    </div>
  )
}

export default DroneLoader
