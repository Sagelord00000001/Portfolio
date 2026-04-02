"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

const technologies = [
  { name: "Next.js", color: "#FFFFFF" },
  { name: "TypeScript", color: "#3178C6" },
  { name: "n8n", color: "#FF6D42" },
  { name: "Python", color: "#F7DF1E" },
  { name: "Tailwind", color: "#06B6D4" },
  { name: "Vercel", color: "#FFFFFF" },
  { name: "WordPress", color: "#21759B" },
  { name: "Linux", color: "#FCC624" },
]

export function TechStackDNA() {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const width = svg.clientWidth
    const height = svg.clientHeight
    const nodes = svg.querySelectorAll("circle")
    nodes.forEach((node, i) => {
      const angle = (i / nodes.length) * Math.PI * 2
      const radius = Math.min(width, height) / 3
      const x = width / 2 + Math.cos(angle) * radius
      const y = height / 2 + Math.sin(angle) * radius
      node.setAttribute("cx", String(x))
      node.setAttribute("cy", String(y))
    })
  }, [])

  return (
    <motion.div
      className="relative w-full h-96 rounded-2xl border border-cyan-500/20 bg-gradient-to-br from-black/20 via-black/40 to-black/20 p-8 overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <svg
        ref={svgRef}
        className="w-full h-full"
        style={{ filter: "drop-shadow(0 0 20px rgba(0, 255, 255, 0.2))" }}
      >
        <defs>
          <linearGradient id="dnaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00ffff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        <circle cx="50%" cy="50%" r="20" fill="url(#dnaGradient)" opacity="0.6" />

        {technologies.map((_, i) => {
          const angle = (i / technologies.length) * Math.PI * 2
          const radius = Math.min(300, 120)
          const x = 150 + Math.cos(angle) * radius
          const y = 150 + Math.sin(angle) * radius
          return (
            <line
              key={`line-${i}`}
              x1="150"
              y1="150"
              x2={x}
              y2={y}
              stroke="url(#dnaGradient)"
              strokeWidth="1"
              opacity="0.5"
            />
          )
        })}

        {technologies.map((tech, i) => {
          const angle = (i / technologies.length) * Math.PI * 2
          const radius = Math.min(300, 120)
          const x = 150 + Math.cos(angle) * radius
          const y = 150 + Math.sin(angle) * radius
          return (
            <motion.circle
              key={tech.name}
              cx={x}
              cy={y}
              r="12"
              fill={tech.color}
              opacity="0.7"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 0.9 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              style={{ filter: `drop-shadow(0 0 10px ${tech.color})` }}
            />
          )
        })}
      </svg>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="grid grid-cols-4 gap-4 text-center pointer-events-none">
          {technologies.map((tech) => (
            <motion.div
              key={tech.name}
              className="text-xs font-semibold text-gray-400"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              viewport={{ once: true }}
            >
              {tech.name}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
