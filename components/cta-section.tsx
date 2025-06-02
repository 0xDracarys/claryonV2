import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MessageCircle, Calendar } from "lucide-react"

export default function CTASection() {
  return (
    <section className="py-20 bg-primary-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-white sm:text-4xl mb-4">Ready to Get Started?</h2>
        <p className="text-xl text-primary-100 max-w-3xl mx-auto mb-8">
          Whether you need legal support, HR services, education guidance, or business consulting - we're here to help
          you navigate your journey with confidence.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/contact">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-primary-600 hover:bg-primary-50 px-8 py-4 text-lg w-full sm:w-auto"
            >
              <Calendar className="mr-2 h-5 w-5" />
              Book Free Consultation
            </Button>
          </Link>

          <Link href="https://wa.me/37060000000" target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary-600 px-8 py-4 text-lg w-full sm:w-auto"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              WhatsApp Us
            </Button>
          </Link>
        </div>

        <p className="text-primary-200 text-sm mt-6">
          Free initial consultation • GDPR compliant • Available in English & Lithuanian
        </p>
      </div>
    </section>
  )
}
