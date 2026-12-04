'use client'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform
} from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'

// Module state survives client navigation but not a reload, so the reveal plays once per visit
let revealed = false

const HeroFrame = ({
  className,
  children
}: {
  className: string
  children: ReactNode
}) => {
  const ref = useRef<HTMLElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  })
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    [
      'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',
      'inset(0% 6% 12% 6% round 0px 0px 32px 32px)'
    ]
  )
  const [first] = useState(!revealed)

  useEffect(() => {
    revealed = true
  }, [])

  return (
    <motion.section
      ref={ref}
      style={still ? undefined : { clipPath }}
      className={`${className} ${first ? 'hero-first' : ''}`}
    >
      {children}
    </motion.section>
  )
}

export default HeroFrame
