"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

export function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light" | "auto">("auto")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const savedTheme = (localStorage.getItem("theme") as "dark" | "light" | "auto") || "auto"
    setTheme(savedTheme)
    applyTheme(savedTheme)
    setMounted(true)
  }, [])

  const applyTheme = (newTheme: "dark" | "light" | "auto") => {
    const htmlElement = document.documentElement
    if (newTheme === "dark") {
      htmlElement.classList.add("dark")
      htmlElement.classList.remove("light")
    } else if (newTheme === "light") {
      htmlElement.classList.remove("dark")
      htmlElement.classList.add("light")
    } else {
      const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches
      if (isDark) {
        htmlElement.classList.add("dark")
        htmlElement.classList.remove("light")
      } else {
        htmlElement.classList.remove("dark")
        htmlElement.classList.add("light")
      }
    }
  }

  const handleThemeChange = (newTheme: "dark" | "light" | "auto") => {
    setTheme(newTheme)
    localStorage.setItem("theme", newTheme)
    applyTheme(newTheme)
  }

  if (!mounted) return null

  const themes = [
    { name: "Dark", value: "dark", icon: "🌙" },
    { name: "Light", value: "light", icon: "☀️" },
    { name: "Auto", value: "auto", icon: "🌗" },
  ] as const

  return (
    <motion.div
      className="hidden sm:flex gap-1 p-1 rounded-full bg-black/40 dark:bg-black/40 backdrop-blur-md border border-white/10"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      {themes.map((t) => (
        <motion.button
          key={t.value}
          onClick={() => handleThemeChange(t.value as "dark" | "light" | "auto")}
          className={`px-2 sm:px-3 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
            theme === t.value
              ? "bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-lg shadow-cyan-500/50"
              : "text-gray-300 hover:text-white"
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          title={t.name}
        >
          <span className="mr-1">{t.icon}</span>
          <span className="hidden sm:inline">{t.name}</span>
        </motion.button>
      ))}
    </motion.div>
  )
}
