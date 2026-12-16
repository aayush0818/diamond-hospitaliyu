import { type ReactNode, useRef } from "react"
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion"
import { useClientReducedMotion } from "@/lib/use-hydrated"

export interface MobileStickyStackProps<T> {
  items: readonly T[]
  getKey: (item: T, index: number) => string
  renderCard: (item: T, index: number, total: number) => ReactNode
  /** Base sticky top offset in px (below fixed mobile nav) */
  baseTop?: number
  /** Incremental top offset per stacked card in px */
  offsetStep?: number
  /** Vertical gap between card slots in px (controls scroll runway per card) */
  cardGapClassName?: string
  /** Optional wrapper class name */
  className?: string
  /** Optional dark/light theme for the live scroll progress rail */
  tone?: "dark" | "light"
  /** Show a subtle champagne-gold scroll progress bar at top of stack */
  showProgressBar?: boolean
}

function StickyStackCard({
  index,
  total,
  progress,
  baseTop,
  offsetStep,
  cardGapClassName,
  reducedMotion,
  children,
}: {
  index: number
  total: number
  progress: MotionValue<number>
  baseTop: number
  offsetStep: number
  cardGapClassName: string
  reducedMotion: boolean
  children: ReactNode
}) {
  const step = 1 / Math.max(total - 1, 1)
  const start = Math.max(0, index * step)
  const end = Math.min(1, (index + 1.15) * step)
  const remaining = Math.max(0, total - 1 - index)
  // Deeper cards tuck back subtly with crisp depth hierarchy (like desktop)
  const targetScale = Math.max(0.88, 1 - remaining * 0.032)

  const scale = useTransform(
    progress,
    [start, end],
    reducedMotion ? [1, 1] : [1, targetScale]
  )
  const scrimOpacity = useTransform(
    progress,
    [start, end],
    reducedMotion ? [0, 0] : [0, Math.min(0.45, remaining * 0.095)]
  )
  const y = useTransform(
    progress,
    [start, end],
    reducedMotion ? [0, 0] : [0, -6]
  )

  const isLast = index === total - 1
  const stickyTop = baseTop + Math.min(index, 5) * offsetStep

  return (
    <div
      className={isLast ? "relative" : `relative ${cardGapClassName}`}
      style={{
        position: reducedMotion ? "relative" : "sticky",
        top: reducedMotion ? undefined : `${stickyTop}px`,
        zIndex: index + 1,
      }}
    >
      <motion.div
        className="relative"
        style={{
          scale,
          y,
          transformOrigin: "50% 0%",
          willChange: reducedMotion ? undefined : "transform",
        }}
      >
        {children}
        {!reducedMotion && !isLast && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-ink"
            style={{ opacity: scrimOpacity }}
          />
        )}
      </motion.div>
    </div>
  )
}

/**
 * MobileStickyStack
 *
 * Authentic scroll-driven sticky card deck for mobile viewports (`< lg`),
 * mirroring desktop's tactile stacked-card choreography via Framer Motion
 * `useScroll` + `useTransform`. Each card glides smoothly over the previous
 * card as it compresses subtly in scale and recedes in depth.
 *
 * IMPORTANT: Ancestor containers MUST use `overflow-x-clip` (never `overflow-hidden`)
 * so CSS `position: sticky` functions properly.
 */
export function MobileStickyStack<T>({
  items,
  getKey,
  renderCard,
  baseTop = 64,
  offsetStep = 10,
  cardGapClassName = "mb-5",
  className = "",
  tone = "dark",
  showProgressBar = false,
}: MobileStickyStackProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useClientReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 70%"],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.3,
  })

  const isDark = tone === "dark"

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {showProgressBar && !reducedMotion && (
        <div
          className={`sticky top-[58px] z-30 mb-4 h-[2px] w-full overflow-hidden ${
            isDark ? "bg-white/10" : "bg-ink/10"
          }`}
          aria-hidden="true"
        >
          <motion.div
            className="h-full origin-left bg-gold"
            style={{ scaleX: smoothProgress }}
          />
        </div>
      )}

      <div className="relative">
        {items.map((item, index) => (
          <StickyStackCard
            key={getKey(item, index)}
            index={index}
            total={items.length}
            progress={smoothProgress}
            baseTop={baseTop}
            offsetStep={offsetStep}
            cardGapClassName={cardGapClassName}
            reducedMotion={reducedMotion}
          >
            {renderCard(item, index, items.length)}
          </StickyStackCard>
        ))}
      </div>
    </div>
  )
}

export interface MobileParallaxMasonryProps<T> {
  items: readonly T[]
  getKey: (item: T, index: number) => string
  renderCard: (item: T, index: number) => ReactNode
  className?: string
}

/**
 * MobileParallaxMasonry
 *
 * Compact 2-column editorial masonry for mobile viewports (`< lg`) with
 * opposing-column Framer Motion `useScroll` + `useTransform` Y parallax drift
 * and crisp `whileInView` curtain unmasking.
 */
export function MobileParallaxMasonry<T>({
  items,
  getKey,
  renderCard,
  className = "",
}: MobileParallaxMasonryProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useClientReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.35,
  })

  const leftY = useTransform(
    smoothProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [14, -14]
  )
  const rightY = useTransform(
    smoothProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [-10, 22]
  )

  const leftItems: Array<{ item: T; index: number }> = []
  const rightItems: Array<{ item: T; index: number }> = []
  items.forEach((item, index) => {
    if (index % 2 === 0) leftItems.push({ item, index })
    else rightItems.push({ item, index })
  })

  return (
    <div
      ref={containerRef}
      className={`grid grid-cols-2 items-start gap-3 ${className}`}
    >
      <motion.div
        style={{ y: leftY, willChange: reducedMotion ? undefined : "transform" }}
        className="flex flex-col gap-3"
      >
        {leftItems.map(({ item, index }) => (
          <motion.div
            key={getKey(item, index)}
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.55,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {renderCard(item, index)}
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        style={{
          y: rightY,
          willChange: reducedMotion ? undefined : "transform",
        }}
        className="mt-5 flex flex-col gap-3"
      >
        {rightItems.map(({ item, index }) => (
          <motion.div
            key={getKey(item, index)}
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.58,
              delay: 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {renderCard(item, index)}
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
