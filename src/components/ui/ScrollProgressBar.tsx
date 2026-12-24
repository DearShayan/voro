import { motion, useScroll, useSpring } from 'framer-motion'

const spring = { stiffness: 120, damping: 28, restDelta: 0.001 }

/**
 * Thin top edge bar — fills left→right with scroll depth.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, spring)

  return (
    <motion.div
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-accent shadow-[0_0_14px_rgba(46,196,182,0.55)]"
      style={{ scaleX }}
      aria-hidden
    />
  )
}