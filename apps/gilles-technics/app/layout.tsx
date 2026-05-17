import type { Metadata } from "next"
import { IBM_Plex_Mono, Lora, Raleway } from "next/font/google"

import { ThemeProvider } from "@/components/theme-provider"
import "@/styles/theme.css"
import "@/styles/motion.css"
import { Toaster } from "@workspace/ui/components/sonner"
import { cn } from "@workspace/ui/lib/utils"

const fontSans = Raleway({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
})

const fontSerif = Lora({
  subsets: ["latin"],
  variable: "--font-serif",
})

const fontMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
})

export const metadata: Metadata = {
  title: "Gilles Technics",
  description:
    "Totaaloplossingen voor moderne woningen: elektriciteit, smart home, warmtepompen, laadpalen en sanitair.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="nl"
      suppressHydrationWarning
      className={cn("antialiased", fontSans.className, fontSans.variable, fontSerif.variable, fontMono.variable)}
    >
      <body>
        <ThemeProvider>
          {children}
          <Toaster position="bottom-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  )
}
