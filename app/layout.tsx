import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import Header from "@/components/header"

const geistSans = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://sage.getaelionix.com"),
  title: {
    default: "Chukwuebuka (Sage) Okonkwo — Fullstack Developer & Automation Engineer",
    template: "%s | Sage Okonkwo",
  },
  description:
    "Fullstack developer and automation engineer based in Lagos, Nigeria. I build SaaS products, client websites, and AI-powered systems — then make sure they rank, convert, and scale.",
  keywords: [
    "fullstack developer Lagos",
    "automation engineer Nigeria",
    "Next.js developer",
    "SaaS developer Nigeria",
    "n8n automation",
    "Chukwuebuka Okonkwo",
    "Sage Aelionix",
    "web developer Nigeria",
    "cybersecurity VAPT Nigeria",
  ],
  authors: [{ name: "Chukwuebuka Emmanuel Okonkwo" }],
  creator: "Chukwuebuka Emmanuel Okonkwo",
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://sage.getaelionix.com",
    siteName: "Sage Okonkwo — Portfolio",
    title: "Chukwuebuka (Sage) Okonkwo — Fullstack Developer & Automation Engineer",
    description:
      "Fullstack developer and automation engineer based in Lagos. SaaS products, automation systems, and EdTech platforms — all production-deployed.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sage Okonkwo — Fullstack Developer & Automation Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chukwuebuka (Sage) Okonkwo — Fullstack Developer & Automation Engineer",
    description:
      "Fullstack developer and automation engineer based in Lagos. SaaS products, automation systems, and EdTech platforms — all production-deployed.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: "https://sage.getaelionix.com",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${geistSans.className} ${geistMono.className} bg-background text-foreground`}>
        <Header />
        {children}
      </body>
    </html>
  )
}
