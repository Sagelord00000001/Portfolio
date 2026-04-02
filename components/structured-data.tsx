export default function StructuredData() {
  // Static hardcoded schema — no user input, safe from XSS
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Chukwuebuka Emmanuel Okonkwo",
    alternateName: "Sage Okonkwo",
    url: "https://sage.getaelionix.com",
    jobTitle: "Fullstack Developer & Automation Engineer",
    description:
      "Fullstack developer and automation engineer based in Lagos, Nigeria. Founder & CEO of Aelionix Technologies. Specialising in SaaS products, content automation, EdTech platforms, and cybersecurity.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lagos",
      addressCountry: "NG",
    },
    email: "emmanuelmrchukwuebuka@gmail.com",
    telephone: "+2347036304089",
    sameAs: [
      "https://github.com/Sagelord00000001",
      "https://linkedin.com/in/okonkwo-chukwuebuka",
      "https://getaelionix.com",
    ],
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "n8n Automation",
      "Python",
      "Machine Learning",
      "NLP",
      "Cybersecurity",
      "VAPT",
      "Technical SEO",
      "SaaS Development",
      "EdTech",
      "WordPress",
    ],
    worksFor: {
      "@type": "Organization",
      name: "Aelionix Technologies",
      url: "https://getaelionix.com",
    },
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
}
