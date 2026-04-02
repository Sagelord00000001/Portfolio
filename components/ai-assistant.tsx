"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedQuestion, setSelectedQuestion] = useState<number | null>(null)

  const questions = [
    {
      q: "What's your most impressive project?",
      a: "NaijaAudit — the only website audit tool built for Nigerian businesses. 500+ businesses audited in beta. Checks WhatsApp links, +234 phone format, 3G mobile speed, and Nigerian local SEO. Live at audit.getaelionix.com.",
    },
    {
      q: "What can you build?",
      a: "SaaS products, client websites, content automation pipelines, EdTech platforms, and AI/NLP models. All production-deployed — not side projects or demos.",
    },
    {
      q: "What's your cybersecurity experience?",
      a: "VAPT certified. Conducted authorised penetration testing on client web applications. Applied security hardening to production sites including a university portal protecting sensitive student data.",
    },
    {
      q: "Do you have SEO experience?",
      a: "Yes. Built a new domain (esctuniversityportal.com) that now outranks an established competitor on key search terms — starting from zero domain history. Technical SEO, on-page, and Core Web Vitals.",
    },
    {
      q: "Are you available for remote work?",
      a: "Yes. Based in Lagos, Nigeria. Open to remote roles globally. Reach me at emmanuelmrchukwuebuka@gmail.com or via the contact form below.",
    },
  ]

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-40 group"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open Sage's AI Guide"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-full blur-lg group-hover:blur-xl transition-all opacity-75 group-hover:opacity-100"></div>
          <div className="relative w-16 h-16 bg-gradient-to-br from-cyan-500 to-violet-600 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg">
            AI
          </div>
        </div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-8 z-40 w-96 bg-gradient-to-br from-black/80 via-black/60 to-black/80 backdrop-blur-2xl rounded-2xl border border-cyan-500/30 p-6 shadow-2xl shadow-cyan-500/20"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
                Sage&apos;s AI Guide
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white transition-colors text-xl leading-none"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <div className="space-y-2 mb-4">
              {questions.map((item, idx) => (
                <motion.button
                  key={idx}
                  onClick={() => setSelectedQuestion(selectedQuestion === idx ? null : idx)}
                  className="w-full text-left p-3 rounded-lg bg-white/5 border border-white/10 text-sm text-gray-300 hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all"
                  whileHover={{ x: 4 }}
                >
                  {item.q}
                </motion.button>
              ))}
            </div>

            {selectedQuestion !== null && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="p-3 rounded-lg bg-gradient-to-r from-cyan-500/10 to-violet-500/10 border border-cyan-500/20 text-sm text-gray-300"
              >
                <p className="text-cyan-300 font-semibold mb-2">Response:</p>
                <p>{questions[selectedQuestion].a}</p>
              </motion.div>
            )}

            <p className="text-xs text-gray-500 mt-4">Click questions to see answers</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
