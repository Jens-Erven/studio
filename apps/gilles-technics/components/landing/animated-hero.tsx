"use client"

import { ArrowRightIcon, PhoneIcon, ShieldCheckIcon, ZapIcon } from "lucide-react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"

import { Button } from "@workspace/ui/components/button"
import type { HeroContent } from "@/lib/content"
import {
  heroItem,
  motionDuration,
  motionEaseOut,
  staggerContainer,
} from "@/lib/motion-presets"

function HighlightIcon({ icon }: { icon?: "zap" | "shield" | "none" }) {
  if (icon === "zap") return <ZapIcon className="size-4 text-primary" />
  if (icon === "shield") return <ShieldCheckIcon className="size-4 text-primary" />
  return null
}

export function AnimatedHero({
  badge,
  title,
  titleAccent,
  description,
  primaryCta,
  secondaryCta,
  highlights,
}: HeroContent) {
  const ref = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const gridY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 48])
  const glowOpacity = useTransform(scrollYProgress, [0, 0.6], [1, reduceMotion ? 1 : 0.35])

  const container = reduceMotion ? { hidden: {}, visible: {} } : staggerContainer
  const item = reduceMotion
    ? { hidden: { opacity: 0 }, visible: { opacity: 1 } }
    : heroItem

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-b"
    >
      {/* Ambient orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          style={{ opacity: glowOpacity }}
          className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_0%,color-mix(in_oklab,var(--color-primary)_24%,transparent),transparent_72%)]"
        />
        {!reduceMotion ? (
          <>
            <motion.div
              className="absolute -top-24 left-[12%] size-[min(28rem,55vw)] rounded-full bg-primary/20 blur-3xl"
              animate={{ x: [0, 24, 0], y: [0, -18, 0], scale: [1, 1.06, 1] }}
              transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute top-8 right-[8%] size-[min(22rem,45vw)] rounded-full bg-chart-2/25 blur-3xl"
              animate={{ x: [0, -20, 0], y: [0, 14, 0], scale: [1, 1.08, 1] }}
              transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
            />
            <motion.div
              className="absolute bottom-0 left-1/2 size-[min(32rem,70vw)] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
              animate={{ opacity: [0.35, 0.55, 0.35] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />
          </>
        ) : null}
        <motion.div
          style={{ y: gridY }}
          className="absolute inset-0 [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--color-foreground)_6%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--color-foreground)_6%,transparent)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(50%_50%_at_50%_0%,black,transparent_88%)]"
        />
      </div>

      <motion.div
        className="mx-auto flex max-w-7xl flex-col items-center px-4 pt-20 pb-16 text-center sm:px-6 sm:pt-28 sm:pb-24 lg:px-8 lg:pt-36 lg:pb-32"
        initial="hidden"
        animate="visible"
        variants={container}
      >
        <motion.span
          variants={item}
          className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-foreground/80 backdrop-blur"
        >
          <motion.span
            className="size-1.5 rounded-full bg-primary"
            animate={reduceMotion ? undefined : { scale: [1, 1.35, 1], opacity: [1, 0.7, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
          {badge}
        </motion.span>

        <motion.h1
          variants={item}
          className="mt-6 max-w-4xl text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
        >
          {title}{" "}
          <span className="text-primary">{titleAccent}</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-5 max-w-2xl text-pretty text-lg text-muted-foreground sm:text-xl"
        >
          {description}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <motion.div whileHover={reduceMotion ? undefined : { scale: 1.02 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }}>
            <Button asChild size="lg" className="h-11 px-5 shadow-md shadow-primary/15">
              <a href={primaryCta.href}>
                <PhoneIcon data-icon="inline-start" />
                {primaryCta.label}
              </a>
            </Button>
          </motion.div>
          <motion.div whileHover={reduceMotion ? undefined : { scale: 1.02 }} whileTap={reduceMotion ? undefined : { scale: 0.98 }}>
            <Button asChild size="lg" variant="outline" className="h-11 border-primary/25 bg-background/60 px-5 backdrop-blur">
              <a href={secondaryCta.href}>
                {secondaryCta.label}
                <ArrowRightIcon data-icon="inline-end" />
              </a>
            </Button>
          </motion.div>
        </motion.div>

        <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          {highlights.map((highlight) => (
            <motion.li
              key={highlight.label}
              variants={item}
              className="inline-flex items-center gap-2 text-sm text-muted-foreground"
            >
              <HighlightIcon icon={highlight.icon} />
              {highlight.prefix ? (
                <span className="font-mono text-primary">{highlight.prefix}</span>
              ) : null}
              {highlight.label}
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* Scroll cue */}
      {!reduceMotion ? (
        <motion.div
          className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: motionDuration.slow, ease: motionEaseOut }}
        >
          <motion.div
            className="flex h-9 w-5 items-start justify-center rounded-full border border-foreground/20 p-1.5"
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <motion.span className="size-1 rounded-full bg-primary" />
          </motion.div>
        </motion.div>
      ) : null}
    </section>
  )
}
