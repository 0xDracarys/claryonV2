import { Card, CardContent } from "@/components/ui/card"
import { Building2, Heart, Banknote, Factory, Truck, Zap } from "lucide-react"

const industries = [
  {
    name: "Financial Services",
    description: "Banking, insurance, and fintech transformation",
    icon: Banknote,
    projects: "150+ projects",
  },
  {
    name: "Healthcare",
    description: "Healthcare systems and medical device companies",
    icon: Heart,
    projects: "100+ projects",
  },
  {
    name: "Manufacturing",
    description: "Industrial and consumer goods manufacturing",
    icon: Factory,
    projects: "120+ projects",
  },
  {
    name: "Technology",
    description: "Software, hardware, and telecommunications",
    icon: Zap,
    projects: "80+ projects",
  },
  {
    name: "Retail & Consumer",
    description: "Retail chains and consumer product companies",
    icon: Building2,
    projects: "90+ projects",
  },
  {
    name: "Logistics & Supply Chain",
    description: "Transportation and logistics optimization",
    icon: Truck,
    projects: "60+ projects",
  },
]

export default function IndustryExpertise() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-secondary-900 sm:text-4xl">Industry Expertise</h2>
          <p className="mt-4 text-lg text-secondary-600">Deep domain knowledge across key industries</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry) => {
            const Icon = industry.icon
            return (
              <Card key={industry.name} className="border-secondary-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="mx-auto w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-secondary-900 mb-2">{industry.name}</h3>
                  <p className="text-secondary-600 mb-3">{industry.description}</p>
                  <div className="text-sm font-medium text-primary-600">{industry.projects}</div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
