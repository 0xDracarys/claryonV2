import { Card, CardContent } from "@/components/ui/card"
import { Search, Lightbulb, Cog, CheckCircle } from "lucide-react"

const processSteps = [
  {
    step: 1,
    title: "Discovery & Assessment",
    description:
      "We begin by understanding your current state, challenges, and objectives through comprehensive analysis.",
    icon: Search,
  },
  {
    step: 2,
    title: "Strategy Development",
    description:
      "Our team develops tailored strategies and solutions based on industry best practices and your unique needs.",
    icon: Lightbulb,
  },
  {
    step: 3,
    title: "Implementation",
    description:
      "We work alongside your team to execute the strategy with careful project management and change support.",
    icon: Cog,
  },
  {
    step: 4,
    title: "Optimization & Support",
    description: "Continuous monitoring and optimization ensure sustainable results and long-term success.",
    icon: CheckCircle,
  },
]

export default function ServiceProcess() {
  return (
    <section className="py-20 bg-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-secondary-900 sm:text-4xl">Our Process</h2>
          <p className="mt-4 text-lg text-secondary-600">A proven methodology that delivers consistent results</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processSteps.map((step) => {
            const Icon = step.icon
            return (
              <Card key={step.step} className="border-secondary-200 text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="mx-auto w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                    <Icon className="h-8 w-8 text-primary-600" />
                  </div>
                  <div className="text-sm font-medium text-primary-600 mb-2">Step {step.step}</div>
                  <h3 className="text-lg font-semibold text-secondary-900 mb-3">{step.title}</h3>
                  <p className="text-secondary-600 text-sm">{step.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
