import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Target, Zap, Users, TrendingUp, Shield, BarChart3 } from "lucide-react"

const services = [
  {
    id: 1,
    title: "Strategic Planning",
    description:
      "Develop comprehensive strategies that align with your business objectives and market opportunities. Our strategic planning process includes market analysis, competitive positioning, and roadmap development.",
    icon: Target,
    slug: "strategic-planning",
    features: ["Market Analysis", "Competitive Intelligence", "Strategic Roadmaps", "Performance Metrics"],
  },
  {
    id: 2,
    title: "Digital Transformation",
    description:
      "Navigate the digital landscape with confidence through our proven transformation methodologies. We help organizations modernize their technology stack and digital processes.",
    icon: Zap,
    slug: "digital-transformation",
    features: ["Technology Assessment", "Digital Strategy", "Process Automation", "Change Management"],
  },
  {
    id: 3,
    title: "Change Management",
    description:
      "Lead organizational change with structured approaches that ensure successful adoption. Our change management expertise helps minimize resistance and maximize engagement.",
    icon: Users,
    slug: "change-management",
    features: ["Stakeholder Engagement", "Communication Strategy", "Training Programs", "Culture Transformation"],
  },
  {
    id: 4,
    title: "Operational Excellence",
    description:
      "Optimize your operations for maximum efficiency and sustainable growth. We identify bottlenecks, streamline processes, and implement best practices.",
    icon: TrendingUp,
    slug: "operational-excellence",
    features: ["Process Optimization", "Lean Implementation", "Quality Management", "Cost Reduction"],
  },
  {
    id: 5,
    title: "Risk Management",
    description:
      "Identify and mitigate risks before they impact your business performance. Our comprehensive risk assessment covers operational, financial, and strategic risks.",
    icon: Shield,
    slug: "risk-management",
    features: ["Risk Assessment", "Compliance Management", "Business Continuity", "Crisis Management"],
  },
  {
    id: 6,
    title: "Performance Analytics",
    description:
      "Leverage data-driven insights to make informed strategic decisions. We help organizations build robust analytics capabilities and measurement frameworks.",
    icon: BarChart3,
    slug: "performance-analytics",
    features: ["Data Strategy", "KPI Development", "Dashboard Design", "Predictive Analytics"],
  },
]

export default function ServicesList() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Card key={service.id} className="border-secondary-200 hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mr-4">
                      <Icon className="h-6 w-6 text-primary-600" />
                    </div>
                    <CardTitle className="text-xl font-semibold text-secondary-900">{service.title}</CardTitle>
                  </div>
                  <CardDescription className="text-secondary-600">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <h4 className="font-medium text-secondary-900 mb-2">Key Features:</h4>
                    <ul className="grid grid-cols-2 gap-1">
                      {service.features.map((feature, index) => (
                        <li key={index} className="text-sm text-secondary-600">
                          • {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href={`/services/${service.slug}`}>
                    <Button
                      variant="ghost"
                      className="w-full text-primary-600 hover:text-primary-700 hover:bg-primary-50"
                    >
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
