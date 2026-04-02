"use client"

import { useState } from "react"

const skillCategories = [
  {
    name: "Frontend",
    skills: [
      { icon: "▲", name: "Next.js", color: "from-white" },
      { icon: "⚛️", name: "React.js", color: "from-cyan-400" },
      { icon: "🎨", name: "Tailwind CSS", color: "from-cyan-400" },
      { icon: "𝚃𝚂", name: "TypeScript", color: "from-blue-400" },
    ],
  },
  {
    name: "Automation",
    skills: [
      { icon: "⚙️", name: "n8n", color: "from-orange-400" },
      { icon: "▶️", name: "YouTube API", color: "from-red-400" },
      { icon: "💼", name: "LinkedIn API", color: "from-blue-400" },
      { icon: "📧", name: "Gmail API", color: "from-green-400" },
    ],
  },
  {
    name: "Cybersecurity",
    skills: [
      { icon: "🔒", name: "VAPT", color: "from-violet-400" },
      { icon: "🛡️", name: "Pen Testing", color: "from-violet-400" },
      { icon: "🔐", name: "Security Hardening", color: "from-pink-400" },
      { icon: "🔍", name: "Vuln Analysis", color: "from-amber-400" },
    ],
  },
  {
    name: "AI & ML",
    skills: [
      { icon: "🐍", name: "Python", color: "from-yellow-400" },
      { icon: "📊", name: "Scikit-learn", color: "from-orange-400" },
      { icon: "🤗", name: "Hugging Face", color: "from-yellow-400" },
      { icon: "🧠", name: "NLP", color: "from-pink-400" },
    ],
  },
  {
    name: "SEO & Growth",
    skills: [
      { icon: "🔎", name: "Technical SEO", color: "from-green-400" },
      { icon: "📍", name: "Local SEO", color: "from-emerald-400" },
      { icon: "⚡", name: "Core Web Vitals", color: "from-yellow-400" },
      { icon: "📝", name: "On-page SEO", color: "from-cyan-400" },
    ],
  },
  {
    name: "Tools & Platforms",
    skills: [
      { icon: "🐙", name: "Git / GitHub", color: "from-white" },
      { icon: "▲", name: "Vercel", color: "from-white" },
      { icon: "🎨", name: "Figma", color: "from-purple-400" },
      { icon: "🔵", name: "WordPress", color: "from-blue-400" },
    ],
  },
]

export default function SkillsSection() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  return (
    <section className="relative py-32 px-4 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-pink-600/10 blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white text-pretty">
            Tech{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-cyan-400">Stack</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Technologies I use in production — not just on résumés
          </p>
        </div>

        <div className="space-y-12">
          {skillCategories.map((category) => (
            <div key={category.name}>
              <h3 className="text-2xl font-bold text-white mb-6 pl-4 border-l-2 border-cyan-400">
                {category.name}
              </h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    className="group relative"
                  >
                    {hoveredSkill === skill.name && (
                      <div
                        className={`absolute -inset-1 bg-gradient-to-r ${skill.color} to-transparent rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-300`}
                      />
                    )}

                    <div className="relative bg-black/40 backdrop-blur-xl rounded-lg p-6 border border-white/10 group-hover:border-white/30 transition-all duration-300 flex flex-col items-center justify-center gap-3 cursor-pointer h-full">
                      <span className="text-4xl">{skill.icon}</span>
                      <span className="text-center font-semibold text-white text-sm">{skill.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
