import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Claryon Group - Strategic Consulting for Modern Enterprises",
  description:
    "Transform your organization with expert guidance from Claryon Group's seasoned consultants. We deliver strategic consulting services that drive growth, efficiency, and sustainable success.",
  keywords:
    "strategic consulting, business transformation, digital transformation, change management, operational excellence, risk management",
  authors: [{ name: "Claryon Group" }],
  openGraph: {
    title: "Claryon Group - Strategic Consulting",
    description: "Strategic consulting for modern enterprises. Transform your organization with expert guidance.",
    url: "https://claryongroup.com",
    siteName: "Claryon Group",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Claryon Group - Strategic Consulting",
    description: "Strategic consulting for modern enterprises.",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
