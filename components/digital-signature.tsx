"use client"

import { motion } from "framer-motion"

export function DigitalSignature() {
  return (
    <motion.svg
      viewBox="0 0 200 100"
      className="w-48 h-auto"
      initial={{ opacity: 0, pathLength: 0 }}
      animate={{ opacity: 1, pathLength: 1 }}
      transition={{ duration: 2, ease: "easeInOut" }}
    >
      <defs>
        <linearGradient id="signatureGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00FFFF" />
          <stop offset="100%" stopColor="#FF00FF" />
        </linearGradient>
      </defs>

      {/* SVG path for signature - replace with actual signature path */}
      <motion.path
        d="M 20 60 Q 50 30 80 60 T 160 60 Q 170 70 180 60"
        fill="none"
        stroke="url(#signatureGradient)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2.5, ease: "easeInOut" }}
      />

      {/* Decorative elements */}
      <motion.circle
        cx="190"
        cy="60"
        r="3"
        fill="url(#signatureGradient)"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
      />
    </motion.svg>
  )
}
