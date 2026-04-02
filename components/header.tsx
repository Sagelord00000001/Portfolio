"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ThemeToggle } from "./theme-toggle"
import { MobileMenu } from "./mobile-menu"

export default function Header() {
  const [isDownloading, setIsDownloading] = useState(false)
  const [hoveredLink, setHoveredLink] = useState<string | null>(null)

  const handleDownloadCV = async () => {
    try {
      setIsDownloading(true)
      const response = await fetch("/cv.pdf")
      if (!response.ok) throw new Error("Failed to download CV")
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = "CV.pdf"
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error("CV download error:", error)
    } finally {
      setIsDownloading(false)
    }
  }

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/20 dark:bg-black/20 backdrop-blur-md">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <motion.div
          className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-violet-400"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          SAGE
        </motion.div>

        <div className="hidden md:flex gap-8">
          {navItems.map((item, idx) => (
            <motion.a
              key={item.label}
              href={item.href}
              onMouseEnter={() => setHoveredLink(item.label)}
              onMouseLeave={() => setHoveredLink(null)}
              className="relative text-gray-300 hover:text-white dark:text-gray-300 dark:hover:text-white transition-colors text-sm font-medium"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
            >
              {item.label}
              {hoveredLink === item.label && (
                <motion.div
                  layoutId="underline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-violet-400"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.a>
          ))}
        </div>

        <motion.div
          className="flex items-center gap-2 md:gap-4"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <ThemeToggle />
          <Button
            onClick={handleDownloadCV}
            disabled={isDownloading}
            size="sm"
            className="hidden sm:inline-flex bg-linear-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-semibold rounded-lg shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/75 transition-all duration-300 disabled:opacity-50"
          >
            {isDownloading ? "Downloading..." : "CV"}
          </Button>

          <MobileMenu />
        </motion.div>
      </nav>
    </header>
  )
}
