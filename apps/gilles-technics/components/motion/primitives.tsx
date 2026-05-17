"use client"

import { motion, useReducedMotion, type Variants } from "motion/react"
import type { ComponentProps, ReactNode } from "react"

type MotionDivProps = ComponentProps<typeof motion.div>

import { cn } from "@workspace/ui/lib/utils"

import {
  fadeUpItem,
  fadeUpItemReduced,
  motionDuration,
  motionEase,
  motionOffset,
  motionViewport,
  scaleInItem,
  staggerContainer,
  staggerContainerFast,
} from "@/lib/motion-presets"

export function useMotionVariants() {
  const reduceMotion = useReducedMotion()
  return {
    reduceMotion: Boolean(reduceMotion),
    item: reduceMotion ? fadeUpItemReduced : fadeUpItem,
    scaleItem: reduceMotion ? fadeUpItemReduced : scaleInItem,
    stagger: reduceMotion ? staggerContainerFast : staggerContainer,
    staggerFast: staggerContainerFast,
  }
}

type MotionRevealProps = MotionDivProps & {
  children: ReactNode
  className?: string
  reveal?: "inView" | "mount"
  delay?: number
  size?: "subtle" | "section" | "hero"
  variant?: "fade" | "scale" | "blur"
}

export function MotionReveal({
  children,
  className,
  reveal = "inView",
  delay = 0,
  size = "section",
  variant = "blur",
  ...props
}: MotionRevealProps) {
  const { reduceMotion, item, scaleItem } = useMotionVariants()
  const y =
    size === "hero"
      ? motionOffset.hero
      : size === "subtle"
        ? motionOffset.subtle
        : motionOffset.section

  const variants: Variants =
    variant === "scale"
      ? scaleItem
      : reduceMotion
        ? fadeUpItemReduced
        : {
            hidden: { opacity: 0, y, filter: variant === "blur" ? "blur(10px)" : "blur(0px)" },
            visible: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: { duration: motionDuration.base, ease: motionEase, delay },
            },
          }

  if (reveal === "mount") {
    return (
      <motion.div
        className={cn(className)}
        initial="hidden"
        animate="visible"
        variants={variants}
        {...props}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={motionViewport}
      variants={variants}
      {...props}
    >
      {children}
    </motion.div>
  )
}

type MotionStaggerProps = MotionDivProps & {
  children: ReactNode
  className?: string
  reveal?: "inView" | "mount"
  fast?: boolean
}

export function MotionStagger({
  children,
  className,
  reveal = "inView",
  fast = false,
  ...props
}: MotionStaggerProps) {
  const { reduceMotion, stagger, staggerFast } = useMotionVariants()
  const container = fast || reduceMotion ? staggerFast : stagger

  if (reveal === "mount") {
    return (
      <motion.div
        className={cn(className)}
        initial="hidden"
        animate="visible"
        variants={container}
        {...props}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={motionViewport}
      variants={container}
      {...props}
    >
      {children}
    </motion.div>
  )
}

type MotionItemProps = MotionDivProps & {
  children: ReactNode
  className?: string
  variant?: "fade" | "scale"
}

export function MotionItem({
  children,
  className,
  variant = "fade",
  ...props
}: MotionItemProps) {
  const { item, scaleItem } = useMotionVariants()

  return (
    <motion.div className={cn(className)} variants={variant === "scale" ? scaleItem : item} {...props}>
      {children}
    </motion.div>
  )
}

type MotionSectionHeaderProps = {
  eyebrow?: ReactNode
  title: ReactNode
  description?: ReactNode
  className?: string
  align?: "left" | "center"
}

export function MotionSectionHeader({
  eyebrow,
  title,
  description,
  className,
  align = "center",
}: MotionSectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left"

  return (
    <MotionStagger className={cn("max-w-2xl", alignClass, className)} reveal="inView">
      {eyebrow ? (
        <MotionItem>
          <p className="text-sm font-medium tracking-wider text-primary uppercase">{eyebrow}</p>
        </MotionItem>
      ) : null}
      <MotionItem>
        <h2 className="my-3 text-4xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {title}
        </h2>
      </MotionItem>
      {description ? (
        <MotionItem>
          <p className="text-lg text-pretty text-muted-foreground">{description}</p>
        </MotionItem>
      ) : null}
    </MotionStagger>
  )
}
