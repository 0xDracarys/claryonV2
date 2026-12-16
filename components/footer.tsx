import Link from "next/link"
import Image from "next/image"
import { Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  const navigation = {
    company: [
      { name: "About Us", href: "/about" },
      { name: "Our Team", href: "/about#team" },
      { name: "Careers", href: "/careers" },
      { name: "News", href: "/news" },
    ],
    services: [
      { name: "Strategic Consulting", href: "/services/strategic-consulting" },
      { name: "Digital Transformation", href: "/services/digital-transformation" },
      { name: "Change Management", href: "/services/change-management" },
      { name: "Operational Excellence", href: "/services/operational-excellence" },
    ],
    resources: [
      { name: "Case Studies", href: "/case-studies" },
      { name: "Insights", href: "/insights" },
      { name: "Whitepapers", href: "/resources" },
      { name: "Webinars", href: "/webinars" },
    ],
    legal: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "/cookies" },
    ],
  }

  const socialLinks = [
    { name: "LinkedIn", href: "#", icon: Linkedin },
    { name: "Twitter", href: "#", icon: Twitter },
    { name: "Email", href: "mailto:contact@claryongroup.com", icon: Mail },
  ]

  return (
    <footer className="bg-secondary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          <div className="lg:col-span-2">
            <div className="mb-4 flex items-baseline gap-1.5">
              <span className="font-serif text-3xl font-bold tracking-tight text-white">Claryon</span>
              <span className="h-2 w-2 rounded-full bg-primary-400" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-secondary-400">Group</span>
            </div>
            <p className="text-secondary-300 mb-6 max-w-md">
              Strategic consulting for modern businesses. We help organizations transform, grow, and achieve sustainable
              success through expert guidance and innovative solutions.
            </p>

            <div className="space-y-3 text-sm text-secondary-300">
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-primary-400" />
                123 Business District, Suite 500, New York, NY 10001
              </div>
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2 text-primary-400" />
                +1 (555) 123-4567
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-2 text-primary-400" />
                contact@claryongroup.com
              </div>
            </div>

            <div className="flex space-x-4 mt-6">
              {socialLinks.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-secondary-400 hover:text-primary-400 transition-colors"
                  >
                    <span className="sr-only">{item.name}</span>
                    <Icon className="h-6 w-6" />
                  </Link>
                )
              })}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-secondary-300 hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Services</h3>
            <ul className="space-y-3">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-secondary-300 hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Resources</h3>
            <ul className="space-y-3">
              {navigation.resources.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-secondary-300 hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Legal</h3>
            <ul className="space-y-3">
              {navigation.legal.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-secondary-300 hover:text-white transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-secondary-400 text-sm">© 2024 Claryon Group. All rights reserved.</p>
            <p className="text-secondary-400 text-sm mt-4 md:mt-0">Designed with precision. Built for performance.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
