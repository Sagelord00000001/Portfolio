"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { getAllProjects } from "@/lib/projects"

const projects = getAllProjects()

export default function ProjectsSection() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  return (
    <section className="relative py-32 px-4 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-cyan-600/10 blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white text-pretty">
            Real{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-pink-400">
              Projects
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Production-deployed. Real users. Real outcomes.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08, duration: 0.6 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredProject(idx)}
              onMouseLeave={() => setHoveredProject(null)}
              className="group relative"
            >
              {hoveredProject === idx && (
                <motion.div
                  className={`absolute -inset-0.5 bg-gradient-to-r ${project.accent} rounded-2xl blur opacity-75 transition duration-500`}
                  animate={{ opacity: [0.75, 0.9, 0.75] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                />
              )}

              <Link href={`/projects/${project.slug}`} className="block h-full">
                <motion.div
                  className="relative bg-gradient-to-br from-black/60 via-black/40 to-black/60 backdrop-blur-xl rounded-2xl p-8 border border-white/10 group-hover:border-white/30 transition-all duration-300 h-full"
                  animate={
                    hoveredProject === idx
                      ? { rotateX: 3, rotateY: -3, y: -8 }
                      : { rotateX: 0, rotateY: 0, y: 0 }
                  }
                  transition={{ duration: 0.3 }}
                  style={{ perspective: "1000px" }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <motion.div
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${project.accent} bg-clip-text text-transparent border border-white/10`}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: idx * 0.08 + 0.2 }}
                      viewport={{ once: true }}
                    >
                      {project.category}
                    </motion.div>

                    {project.featured && (
                      <span className="px-2 py-0.5 rounded-full text-xs font-semibold border border-cyan-500/40 text-cyan-300 bg-cyan-500/10">
                        Featured
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                  <p className="text-gray-300 mb-4 leading-relaxed text-sm">{project.tagline}</p>

                  {project.results.length > 0 && (
                    <div className="mb-6 p-4 rounded-lg bg-white/5 border border-white/10">
                      <p className="text-xs text-cyan-300 font-semibold mb-2">Key Outcome:</p>
                      <p className="text-sm text-gray-300">{project.results[0]}</p>
                    </div>
                  )}

                  <div className="flex gap-2 flex-wrap mb-4">
                    {project.stack.slice(0, 4).map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 text-xs font-semibold text-gray-300 bg-white/5 rounded-full border border-white/10 group-hover:border-white/20 transition-colors"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 text-sm text-cyan-400 group-hover:text-cyan-300 transition-colors">
                    <span>View case study</span>
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>

                  <motion.div
                    className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/10 via-violet-500/5 to-transparent"
                    style={{ pointerEvents: hoveredProject === idx ? "auto" : "none" }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredProject === idx ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
