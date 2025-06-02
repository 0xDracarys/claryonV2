import { Card, CardContent } from "@/components/ui/card"
import { Shield, Globe, Users, Award, Clock, Heart } from "lucide-react"

const reasons = [
  {
    title: "GDPR Compliant & Secure",
    description: "Full compliance with European data protection regulations ensuring your privacy and security.",
    icon: Shield,
  },
  {
    title: "EU-Wide Expertise",
    description: "Deep knowledge of European laws, regulations, and business practices across 15+ countries.",
    icon: Globe,
  },
  {
    title: "Multilingual Support",
    description: "Services available in English and Lithuanian with cultural understanding for international clients.",
    icon: Users,
  },
  {
    title: "Licensed Professionals",
    description: "Qualified legal professionals, certified HR specialists, and experienced business consultants.",
    icon: Award,
  },
  {
    title: "Fast Response Time",
    description: "Quick turnaround on consultations and documentation with 24-48 hour response guarantee.",
    icon: Clock,
  },
  {
    title: "Personal Approach",
    description: "Dedicated support with empathy and understanding for each client's unique situation.",
    icon: Heart,
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-secondary-900 sm:text-4xl">Why Choose Claryon Group?</h2>
          <p className="mt-4 text-lg text-secondary-600 max-w-3xl mx-auto">
            Built on trust, transparency, and empathy - the values that guide every client relationship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <Card key={index} className="border-secondary-200 hover:shadow-lg transition-shadow text-center">
                <CardContent className="p-6">
                  <div className="mx-auto w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-secondary-900 mb-3">{reason.title}</h3>
                  <p className="text-secondary-600">{reason.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
