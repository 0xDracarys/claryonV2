import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Scale, Users, GraduationCap, TrendingUp } from "lucide-react"

const services = [
  {
    id: 1,
    title: "Legal Services",
    description:
      "Specialized legal support in immigration, criminal, and business law with expert representation across EU jurisdictions.",
    icon: Scale,
    slug: "legal-services",
    specializations: ["Immigration Law", "Criminal Law", "Business Law", "EU Compliance"],
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: 2,
    title: "HR Services",
    description:
      "Connect companies with international talent and facilitate work opportunities across the European Union.",
    icon: Users,
    slug: "hr-services",
    specializations: ["Talent Acquisition", "Work Permits", "EU Mobility", "HR Compliance"],
    color: "bg-green-100 text-green-600",
  },
  {
    id: 3,
    title: "Education Consulting",
    description:
      "Guide students from India and non-EU countries to choose the right educational path in Lithuania and Europe.",
    icon: GraduationCap,
    slug: "education-consulting",
    specializations: ["University Placement", "Student Visas", "Career Guidance", "Mentorship"],
    color: "bg-purple-100 text-purple-600",
  },
  {
    id: 4,
    title: "Business Consulting",
    description:
      "Strategic business advisory and leadership coaching for entrepreneurs and executives looking to expand in Europe.",
    icon: TrendingUp,
    slug: "business-consulting",
    specializations: ["Strategic Planning", "Market Entry", "Leadership Coaching", "Business Setup"],
    color: "bg-orange-100 text-orange-600",
  },
]

export default function ServicesOverview() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-secondary-900 sm:text-4xl">Our Core Services</h2>
          <p className="mt-4 text-lg text-secondary-600 max-w-3xl mx-auto">
            Comprehensive professional services designed to support individuals and businesses across four key areas of
            expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <Card
                key={service.id}
                className="border-secondary-200 hover:shadow-lg transition-all duration-300 hover:border-primary-300 group"
              >
                <CardHeader>
                  <div className="flex items-center mb-4">
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${service.color} group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle className="text-xl font-semibold text-secondary-900">{service.title}</CardTitle>
                  </div>
                  <CardDescription className="text-secondary-600">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <h4 className="font-medium text-secondary-900 mb-2">Key Areas:</h4>
                    <div className="grid grid-cols-2 gap-1">
                      {service.specializations.map((spec, index) => (
                        <div key={index} className="text-sm text-secondary-600">
                          • {spec}
                        </div>
                      ))}
                    </div>
                  </div>
                  <Link href={`/${service.slug}`} className="block">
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

        <div className="text-center mt-12">
          <p className="text-secondary-600 mb-6">
            Need help with multiple services? We offer integrated solutions tailored to your specific needs.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary-600 hover:bg-primary-700 text-white">
              Schedule Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
