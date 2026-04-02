"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ParticleBackground } from "./particle-background"
import { HolographicGrid } from "./holographic-grid"
import { motion } from "framer-motion"

export default function HeroSection() {
  const [isDownloading, setIsDownloading] = useState(false)
  const [displayedText, setDisplayedText] = useState("")
  const fullText =
    "Fullstack developer and automation engineer based in Lagos. I build SaaS products, client websites, and AI-powered systems — then make sure they rank, convert, and scale."

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(timer)
      }
    }, 20)
    return () => clearInterval(timer)
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  const handleDownloadCV = async () => {
    try {
      setIsDownloading(true)
      const response = await fetch("/cv.pdf")
      if (!response.ok) {
        window.location.href =
          "mailto:emmanuelmrchukwuebuka@gmail.com?subject=CV Request&body=Hi Sage, I'd like to request your CV."
        return
      }
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = "Sage-Okonkwo-CV.pdf"
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch {
      window.location.href =
        "mailto:emmanuelmrchukwuebuka@gmail.com?subject=CV Request&body=Hi Sage, I'd like to request your CV."
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 px-4">
      <ParticleBackground />
      <HolographicGrid />

      <motion.div
        className="relative z-10 max-w-4xl text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div
          className="mb-8 inline-block"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/5 backdrop-blur-sm">
            <span className="text-cyan-400 text-sm font-semibold">
              Lagos, Nigeria · Open to Remote
            </span>
          </div>
        </motion.div>

        <motion.h1
          className="text-7xl md:text-8xl font-bold mb-6 tracking-tight text-pretty"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <span className="text-white">I Build Things</span>
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400">
            That Work.
          </span>
        </motion.h1>

        <motion.p
          className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto font-light leading-relaxed min-h-[96px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          {displayedText}
          <span className="animate-pulse">|</span>
        </motion.p>

        <motion.div
          className="flex gap-6 justify-center flex-wrap"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <Button
            onClick={() => scrollToSection("projects")}
            size="lg"
            className="group relative px-8 py-6 text-lg bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-bold rounded-lg shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/75 transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              View My Work
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </Button>

          <Button
            onClick={handleDownloadCV}
            disabled={isDownloading}
            size="lg"
            className="group relative px-8 py-6 text-lg bg-gradient-to-r from-pink-500 to-cyan-600 hover:from-pink-400 hover:to-cyan-500 text-white font-bold rounded-lg shadow-lg shadow-pink-500/50 hover:shadow-pink-500/75 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="relative z-10 flex items-center gap-2">
              {isDownloading ? "Requesting..." : "Download CV"}
              <svg
                className="w-5 h-5 group-hover:translate-y-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
            </span>
          </Button>

          <Button
            onClick={() => scrollToSection("contact")}
            variant="outline"
            size="lg"
            className="px-8 py-6 text-lg border-violet-500/50 text-violet-300 hover:bg-violet-500/10 hover:border-violet-400 backdrop-blur-sm transition-all duration-300 bg-transparent"
          >
            Get In Touch
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-10 w-3 h-3 bg-cyan-400 rounded-full opacity-60"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
      />
      <motion.div
        className="absolute top-20 right-20 w-2 h-2 bg-pink-400 rounded-full opacity-40"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, delay: 0.7 }}
      />
      <motion.div
        className="absolute top-1/3 left-1/4 w-1 h-1 bg-violet-400 rounded-full opacity-50"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
      />
    </section>
  )
}
