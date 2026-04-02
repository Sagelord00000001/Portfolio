"use client"

import type React from "react"
import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { DigitalSignature } from "./digital-signature"

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [loading, setLoading] = useState(false)
  const [feedback, setFeedback] = useState("")
  const formRef = useRef<HTMLFormElement>(null)

  const socialLinks = [
    { name: "GitHub", url: "https://github.com/Sagelord00000001", icon: "⚙️" },
    { name: "LinkedIn", url: "https://linkedin.com/in/okonkwo-chukwuebuka", icon: "💼" },
    { name: "Aelionix", url: "https://getaelionix.com", icon: "🌐" },
    { name: "Email", url: "mailto:emmanuelmrchukwuebuka@gmail.com", icon: "📧" },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setFeedback("✗ Please enter a valid email address.")
      return
    }
    if (formData.message.trim().length < 10) {
      setFeedback("✗ Message must be at least 10 characters long.")
      return
    }
    setLoading(true)
    setFeedback("")
    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, to: "emmanuelmrchukwuebuka@gmail.com" }),
      })
      const data = await response.json()
      if (response.ok) {
        setFeedback("✓ Message sent! I'll get back to you within 24 hours.")
        setFormData({ name: "", email: "", message: "" })
        setTimeout(() => setFeedback(""), 6000)
      } else {
        setFeedback(`✗ ${data.error || "Failed to send. Please email me directly."}`)
      }
    } catch {
      setFeedback("✗ Network error. Email me directly at emmanuelmrchukwuebuka@gmail.com")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="relative py-32 px-4 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-violet-600/20 blur-3xl"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full bg-pink-600/20 blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto">
        <motion.div
          className="relative group"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-violet-500 to-pink-500 rounded-3xl blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500"></div>

          <div className="relative bg-gradient-to-br from-black/70 via-black/50 to-black/70 backdrop-blur-2xl rounded-3xl p-12 md:p-16 border border-white/10">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white text-pretty">
                Let&apos;s{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-pink-400">
                  Work Together
                </span>
              </h2>

              <p className="text-xl text-gray-300 mb-4 max-w-2xl mx-auto leading-relaxed">
                Open to remote roles, freelance projects, and agency partnerships.
              </p>
              <p className="text-base text-gray-500">
                📍 Lagos, Nigeria ·{" "}
                <a
                  href="mailto:emmanuelmrchukwuebuka@gmail.com"
                  className="text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  emmanuelmrchukwuebuka@gmail.com
                </a>{" "}
                · +234 703 630 4089
              </p>
            </motion.div>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 mb-8">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <label className="block text-sm font-semibold text-cyan-300 mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  placeholder="Your name"
                  className="w-full bg-black/60 border border-cyan-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:border-cyan-400 focus:outline-none transition-colors"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <label className="block text-sm font-semibold text-cyan-300 mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  placeholder="your@email.com"
                  className="w-full bg-black/60 border border-cyan-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:border-cyan-400 focus:outline-none transition-colors"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <label className="block text-sm font-semibold text-cyan-300 mb-2">Message</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  placeholder="Tell me about your project or role..."
                  rows={5}
                  className="w-full bg-black/60 border border-cyan-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:border-cyan-400 focus:outline-none transition-colors resize-none"
                />
              </motion.div>

              {feedback && (
                <motion.p
                  className={`text-sm font-semibold ${feedback.startsWith("✓") ? "text-cyan-400" : "text-red-400"}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {feedback}
                </motion.p>
              )}

              <motion.button
                type="submit"
                disabled={loading}
                className="w-full px-8 py-3 text-lg bg-gradient-to-r from-cyan-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 disabled:from-gray-600 disabled:to-gray-600 text-white font-bold rounded-lg shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/75 transition-all duration-300"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.45, duration: 0.6 }}
                viewport={{ once: true }}
              >
                {loading ? "Sending..." : "Send Message"}
              </motion.button>
            </form>

            <motion.div
              className="flex gap-4 justify-center flex-wrap mb-12"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Button
                variant="outline"
                className="px-8 py-6 text-lg border-violet-500/50 text-violet-300 hover:bg-violet-500/10 hover:border-violet-400 backdrop-blur-sm transition-all duration-300 bg-transparent"
                onClick={() =>
                  window.open(
                    "https://calendly.com/emmanuelmrchukwuebuka",
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
              >
                Book a Call
              </Button>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              viewport={{ once: true }}
            >
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  rel="noopener noreferrer"
                  target={social.url.startsWith("mailto") ? "_self" : "_blank"}
                  aria-label={`Visit ${social.name}`}
                  className="group/social px-4 py-3 rounded-lg border border-white/10 text-gray-300 hover:text-white hover:border-cyan-400/50 hover:bg-cyan-400/10 transition-all duration-300 font-semibold text-sm text-center"
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="mr-2">{social.icon}</span>
                  {social.name}
                </motion.a>
              ))}
            </motion.div>

            <motion.div
              className="flex justify-center pt-8 border-t border-white/10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <DigitalSignature />
            </motion.div>
          </div>
        </motion.div>

        <footer className="mt-16 text-center text-gray-500 text-sm space-y-2">
          <p>© 2025 Chukwuebuka Emmanuel Okonkwo · All rights reserved</p>
          <p>
            Built with Next.js · Deployed on{" "}
            <a
              href="https://getaelionix.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-500 hover:text-cyan-400 transition-colors"
            >
              Aelionix Technologies
            </a>
          </p>
        </footer>
      </div>
    </section>
  )
}
