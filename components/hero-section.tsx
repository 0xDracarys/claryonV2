import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, MessageCircle } from "lucide-react"

interface HeroSectionProps {
  headline: string
  subheadline: string
  ctaText: string
  ctaLink: string
  secondaryCta?: string
  secondaryCtaLink?: string
}

export default function HeroSection({
  headline,
  subheadline,
  ctaText,
  ctaLink,
  secondaryCta,
  secondaryCtaLink,
}: HeroSectionProps) {
  return (
    <section className="relative bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-20 lg:py-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-secondary-900 sm:text-6xl lg:text-7xl">{headline}</h1>
          <p className="mt-6 text-lg leading-8 text-secondary-600 max-w-4xl mx-auto sm:text-xl">{subheadline}</p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href={ctaLink}>
              <Button
                size="lg"
                className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 text-lg w-full sm:w-auto"
              >
                {ctaText}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>

            {secondaryCta && secondaryCtaLink && (
              <Link href={secondaryCtaLink}>
                <Button
                  variant="outline"
                  size="lg"
                  className="px-8 py-4 text-lg border-primary-200 text-primary-700 hover:bg-primary-50 w-full sm:w-auto"
                >
                  {secondaryCta}
                </Button>
              </Link>
            )}

            <Link href="https://wa.me/37060000000" target="_blank" rel="noopener noreferrer">
              <Button
                variant="ghost"
                size="lg"
                className="px-8 py-4 text-lg text-primary-600 hover:text-primary-700 hover:bg-primary-50 w-full sm:w-auto"
              >
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-secondary-500">
            <div className="flex items-center">
              <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
              GDPR Compliant
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
              Licensed Legal Professionals
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-primary-500 rounded-full mr-2"></span>
              EU-Wide Coverage
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-secondary-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
    </section>
  )
}
