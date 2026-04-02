"use client"

import { motion } from "framer-motion"

const bioLines = [
  "I'm Chukwuebuka (Sage) — a fullstack developer,",
  "automation engineer, and founder based in Lagos, Nigeria.",
  "Building production software since 2023: from SaaS audit",
  "tools with 500+ users to university portals that outrank",
  "established competitors on Google.",
]

const tags = ["Next.js", "n8n Automation", "SaaS", "Cybersecurity", "SEO", "Python", "EdTech"]

export default function AboutSection() {
  const profileImage = "/profile.png"

  return (
    <section id="about" className="relative py-20 md:py-32 px-4 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-violet-600/10 blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 md:mb-8 text-white">
              About{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-violet-400">Me</span>
            </h2>

            <div className="space-y-1 mb-6">
              {bioLines.map((line, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="text-base md:text-lg text-gray-300 leading-relaxed font-light"
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <motion.p
              className="text-base md:text-lg text-gray-400 mb-8 leading-relaxed font-light"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              viewport={{ once: true }}
            >
              I run Aelionix Technologies, a digital agency serving clients across Nigeria, the UK, and UAE. Certified
              in front-end development, cybersecurity/VAPT, and AI engineering. I build things that work in the real
              world — not demos.
            </motion.p>

            <motion.div
              className="flex gap-2 md:gap-3 flex-wrap"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              viewport={{ once: true }}
            >
              {tags.map((tag, idx) => (
                <motion.span
                  key={tag}
                  className="px-3 md:px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-300 text-xs md:text-sm font-semibold backdrop-blur-sm hover:border-cyan-400/50 transition-colors"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + idx * 0.08, duration: 0.4 }}
                  viewport={{ once: true }}
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              className="mt-8 flex gap-4 flex-wrap"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="px-4 py-3 rounded-lg border border-white/10 bg-white/5 text-center">
                <p className="text-2xl font-bold text-white">8+</p>
                <p className="text-xs text-gray-400 mt-1">Projects Deployed</p>
              </div>
              <div className="px-4 py-3 rounded-lg border border-white/10 bg-white/5 text-center">
                <p className="text-2xl font-bold text-white">500+</p>
                <p className="text-xs text-gray-400 mt-1">NaijaAudit Users</p>
              </div>
              <div className="px-4 py-3 rounded-lg border border-white/10 bg-white/5 text-center">
                <p className="text-2xl font-bold text-white">3</p>
                <p className="text-xs text-gray-400 mt-1">Certifications</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="relative group"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/50 via-violet-500/50 to-pink-500/50 rounded-2xl blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="relative bg-black/40 backdrop-blur-2xl rounded-2xl p-6 md:p-8 border border-white/10 group-hover:border-cyan-400/50 transition-colors duration-300">
              <motion.img
                src={profileImage}
                alt="Chukwuebuka (Sage) Okonkwo — Fullstack Developer"
                className="w-full max-h-[500px] object-contain rounded-2xl border border-cyan-400/50"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                viewport={{ once: true }}
              />

              <div className="mt-6 space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <span className="text-cyan-400">📍</span>
                  Lagos, Nigeria · Open to Remote
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <span className="text-cyan-400">🏢</span>
                  Founder & CEO, Aelionix Technologies
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <span className="text-cyan-400">🎓</span>
                  BSc Computer Science · Academic Excellence 2025
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
