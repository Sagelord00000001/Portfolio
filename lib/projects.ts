export interface Project {
  slug: string
  title: string
  tagline: string
  url?: string
  urlLabel?: string
  problem: string
  solution: string
  stack: string[]
  results: string[]
  accent: string
  featured: boolean
  order: number
  category: string
}

export const projects: Project[] = [
  {
    slug: "naija-audit",
    title: "NaijaAudit",
    tagline: "The only website audit tool built specifically for Nigerian businesses.",
    url: "https://audit.getaelionix.com",
    urlLabel: "audit.getaelionix.com",
    problem:
      "Nigerian SMEs have no visibility into why their websites aren't converting. Generic audit tools like Lighthouse and SEMrush don't check Nigerian-specific factors — WhatsApp links, +234 phone formats, 3G mobile speeds, or local SEO signals. Businesses were paying for audits that missed the most important issues.",
    solution:
      "Built a 50+ check audit engine from scratch on Next.js and Vercel. NaijaAudit runs automated checks across SEO, performance on 3G mobile networks, WhatsApp link validation, +234 phone format compliance, Nigerian local SEO signals, and security. Results delivered in under 30 seconds. Freemium model drives organic acquisition.",
    stack: ["Next.js 15", "Vercel", "TypeScript", "Tailwind CSS"],
    results: [
      "500+ Nigerian businesses audited in beta",
      "Results delivered in under 30 seconds",
      "Only audit tool checking WhatsApp, +234 format, and Nigerian local SEO",
      "Built, designed, and launched solo",
      "Freemium model — free tier drives acquisition",
    ],
    accent: "from-cyan-400 to-blue-600",
    featured: true,
    order: 1,
    category: "SaaS Product",
  },
  {
    slug: "esct-verification-portal",
    title: "ESCT University Certificate Verification Portal",
    tagline: "Built from zero domain history — now outranks an established competitor on key search terms.",
    url: "https://esctuniversityportal.com",
    urlLabel: "esctuniversityportal.com",
    problem:
      "Certificate fraud is widespread in Nigerian higher education. Employers had no reliable online system to verify ESCT University credentials without calling the institution directly. The existing domain (esct-benin.com) had years of authority but no verification infrastructure.",
    solution:
      "Built a graduate certificate verification portal on a brand-new domain. Employers enter a student ID and verify credentials in real time. Applied technical SEO, on-page optimisation, and security hardening from day one — treating SEO as an engineering problem, not an afterthought.",
    stack: ["WordPress", "Custom PHP", "Technical SEO", "Security Hardening"],
    results: [
      "esctuniversityportal.com outranks esct-benin.com on majority of key search terms",
      "Achieved from zero domain history — no prior authority",
      "Real-time credential verification in production",
      "Security hardened to protect sensitive student data",
    ],
    accent: "from-violet-400 to-purple-600",
    featured: true,
    order: 2,
    category: "EdTech / SEO",
  },
  {
    slug: "aelionix-content-ops",
    title: "Aelionix Content Operations System",
    tagline: "4-pipeline automation suite — entire content operation runs without manual intervention.",
    problem:
      "Publishing consistent content across YouTube, email, blog, and LinkedIn manually requires 15–20 hours per week. Most founders either burn out producing content or go dark entirely. Neither outcome is acceptable for a growing agency.",
    solution:
      "Built a 4-pipeline automation suite on n8n. Pipeline 1 (YouTube): topic idea → AI-generated script + scene breakdown → AI voiceover via TTS → auto-published to YouTube. Pipeline 2 (Email): form submission → personalised automated response sequences. Pipeline 3 (Blog): AI writes post → auto-published to Aelionix website. Pipeline 4 (LinkedIn): AI generates post → scheduled → posted at peak engagement hours.",
    stack: ["n8n", "YouTube Data API", "LinkedIn API", "Gmail API", "OpenAI TTS", "OpenAI API"],
    results: [
      "Zero hours of manual content publishing",
      "4 channels publishing simultaneously from a single trigger",
      "YouTube, email, blog, and LinkedIn all automated end-to-end",
      "Entire content operation runs autonomously",
    ],
    accent: "from-pink-400 to-rose-600",
    featured: true,
    order: 3,
    category: "Automation",
  },
  {
    slug: "riverdale-edtech",
    title: "Riverdale EdTech System",
    tagline: "Full two-product EdTech system — school website plus standalone admission portal.",
    url: "https://schhol-website.vercel.app",
    urlLabel: "Live Demo",
    problem:
      "Schools need a complete digital presence — not just a brochure site. They need a professional website, a functional admissions workflow, application tracking, and a secure dashboard for staff. Building these as separate tools leaves gaps and creates friction for applicants.",
    solution:
      "Built two products: (1) A 7-page school website with homepage, academics, admissions, e-learning section, and newsroom. (2) A standalone admission portal with full authentication (sign in / create account), application tracking, and a secure dashboard. Both products deployed on Vercel.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    results: [
      "Two-product system fully deployed",
      "Admission portal with auth, tracking, and secure dashboard",
      "School website with 7 pages including e-learning and newsroom",
    ],
    accent: "from-emerald-400 to-teal-600",
    featured: true,
    order: 4,
    category: "EdTech",
  },
  {
    slug: "naija-property",
    title: "NaijaProperty",
    tagline: "Nigerian real estate listing platform — map view, structured listings, Naira pricing.",
    url: "https://naijaproperty.ng",
    urlLabel: "naijaproperty.ng",
    problem:
      "Nigerian real estate listings are fragmented across WhatsApp groups and informal channels with no searchable, structured platform. Buyers and renters have no way to filter properties by location, price, or type without calling agents directly.",
    solution:
      "Built a full listing platform with map view, grid/list layout toggle, user accounts, sign up/login, property categories, and Naira pricing. 26+ listings at launch across Lagos, priced from ₦26M to ₦450M.",
    stack: ["WordPress", "Custom Configuration", "Map Integration", "User Auth"],
    results: [
      "26+ property listings at launch",
      "Properties priced ₦26M–₦450M across Lagos",
      "Map view, grid/list layouts, user auth",
      "Live platform serving Lagos real estate market",
    ],
    accent: "from-amber-400 to-orange-600",
    featured: false,
    order: 5,
    category: "Real Estate",
  },
  {
    slug: "ijenwa-fertility-clinic",
    title: "Ijenwa Fertility Clinic",
    tagline: "Full client website with e-commerce for treatments and WooCommerce booking.",
    url: "https://ijenwafertilityclinic.org",
    urlLabel: "ijenwafertilityclinic.org",
    problem:
      "A fertility clinic with no digital presence and no way to book appointments or sell treatment packages online. Patients had to call the clinic for every enquiry, limiting reach and creating friction in the patient journey.",
    solution:
      "Built a complete WordPress + WooCommerce site with e-commerce for 25 treatment packages (₦10k–₦200k), a WooCommerce booking system, services pages, patient testimonials, and FAQ. Sole developer and IT specialist for the clinic.",
    stack: ["WordPress", "WooCommerce", "PHP", "E-commerce"],
    results: [
      "Clinic fully operational online",
      "25 treatment packages purchasable (₦10k–₦200k)",
      "WooCommerce booking system live",
      "Patient testimonials, FAQ, and services pages",
      "Sole developer and ongoing IT specialist",
    ],
    accent: "from-rose-400 to-pink-600",
    featured: false,
    order: 6,
    category: "Healthcare / E-commerce",
  },
  {
    slug: "aelionix-agency",
    title: "Aelionix Technologies",
    tagline: "Digital agency website — pricing calculator, case studies, clients across Nigeria, UK, and UAE.",
    url: "https://getaelionix.com",
    urlLabel: "getaelionix.com",
    problem:
      "A Lagos-based digital agency needed a conversion-focused website that could credibly serve international clients, present pricing in GBP for UK/UAE prospects, and clearly communicate its service offering across markets with different expectations.",
    solution:
      "Built a full Next.js agency website with a dynamic pricing calculator, services pages, case studies, blog, and lead capture. Positioned for UK, Nigeria, and UAE markets. Services starting from £400.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    results: [
      "Live agency site serving clients across Nigeria, UK, and UAE",
      "Services from £400 — GBP pricing for international market",
      "Pricing calculator, case studies, and blog",
      "Actively acquiring inbound leads",
    ],
    accent: "from-cyan-400 to-violet-600",
    featured: false,
    order: 7,
    category: "Agency Website",
  },
  {
    slug: "fake-news-detector",
    title: "Fake News Detector",
    tagline: "NLP classification model — trained, deployed, and publicly live on Hugging Face Spaces.",
    url: "https://huggingface.co/spaces/sagelord001/AI_Project",
    urlLabel: "huggingface.co/spaces/sagelord001",
    problem:
      "Misinformation spreads faster than corrections. Manual fact-checking doesn't scale. A model that can classify text as real or fake news at inference time could be deployed as a filter or API for media platforms.",
    solution:
      "Trained an NLP-based fake news classification model using Python and Scikit-learn. Deployed live on Hugging Face Spaces, publicly accessible for inference.",
    stack: ["Python", "Scikit-learn", "NLP", "Hugging Face Spaces"],
    results: [
      "Live model on Hugging Face Spaces",
      "Publicly accessible for inference",
      "Demonstrates NLP/ML engineering capability",
    ],
    accent: "from-yellow-400 to-amber-600",
    featured: false,
    order: 8,
    category: "AI / ML",
  },
]

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getFeaturedProjects(): Project[] {
  return projects
    .filter((p) => p.featured)
    .sort((a, b) => a.order - b.order)
}

export function getAllProjects(): Project[] {
  return projects.sort((a, b) => a.order - b.order)
}
