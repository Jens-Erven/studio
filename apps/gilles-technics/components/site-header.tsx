"use client"

import { MenuIcon, PhoneIcon } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import Image from "next/image"
import Link from "next/link"
import * as React from "react"

import { Button } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"

import { motionDuration, motionEase, staggerContainerFast } from "@/lib/motion-presets"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@workspace/ui/components/sheet"

import { ThemeToggle } from "@/components/theme-toggle"

const navLinks = [
  { label: "Diensten", href: "/#services" },
  { label: "Projecten", href: "/#projects" },
  { label: "Over ons", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
  { label: "Vacatures", href: "/#careers" },
]

export function SiteHeader() {
  const [open, setOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const reduceMotion = useReducedMotion()

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <motion.header
      className={cn(
        "site-header-shell sticky top-0 z-40 w-full border-b bg-background/70 backdrop-blur transition-[border-color,box-shadow] duration-300 supports-[backdrop-filter]:bg-background/60",
        scrolled
          ? "border-border/80 shadow-sm"
          : "border-border/60",
      )}
      initial={reduceMotion ? false : { opacity: 0, y: -10 }}
      animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: motionDuration.fast, ease: motionEase }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -8 }}
          animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          transition={{ duration: motionDuration.fast, ease: motionEase, delay: 0.05 }}
        >
        <Link href="/" className="flex items-center gap-2.5" aria-label="Gilles Technics — startpagina">
          <Image
            src="/logo-mark.png"
            alt=""
            width={32}
            height={32}
            className="size-8 shrink-0"
            priority
          />
          <span className="text-base font-semibold tracking-tight sm:text-lg">
            Gilles Technics
          </span>
        </Link>
        </motion.div>

        <motion.nav
          aria-label="Hoofdnavigatie"
          className="hidden items-center gap-1 md:flex"
          initial={reduceMotion ? false : "hidden"}
          animate={reduceMotion ? undefined : "visible"}
          variants={reduceMotion ? undefined : staggerContainerFast}
        >
          {navLinks.map((link) => (
            <motion.div key={link.href} variants={reduceMotion ? undefined : { hidden: { opacity: 0, y: -6 }, visible: { opacity: 1, y: 0 } }}>
              <Link
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
        </motion.nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
            transition={{ duration: motionDuration.fast, ease: motionEase, delay: 0.35 }}
            className="hidden sm:block"
          >
            <Button asChild variant="default" size="sm">
              <Link href="/#contact" className="motion-lift">
                <PhoneIcon data-icon="inline-start" />
                Neem contact op
              </Link>
            </Button>
          </motion.div>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                className="md:hidden"
                aria-label="Menu openen"
              >
                <MenuIcon />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 p-0">
              <SheetHeader className="border-b">
                <SheetTitle className="text-base">Menu</SheetTitle>
                <SheetDescription className="sr-only">
                  Mobiele navigatie
                </SheetDescription>
              </SheetHeader>
              <nav
                aria-label="Mobiele navigatie"
                className="flex flex-col gap-0.5 px-2 py-3"
              >
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      className="rounded-md px-3 py-2.5 text-base font-medium text-foreground transition-colors hover:bg-muted"
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Link
                    href="/#contact"
                    className="mt-3 inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    <PhoneIcon className="size-4" />
                    Neem contact op
                  </Link>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  )
}
