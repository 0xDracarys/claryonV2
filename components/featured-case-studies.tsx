import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, TrendingUp } from "lucide-react"

const featuredCaseStudies = [
  {
    id: 1,
    title: "Digital Transformation at Global Manufacturing Corp",
    client: "Global Manufacturing Corp",
    industry: "Manufacturing",
    challenge: "Legacy systems hindering operational efficiency",
    results: ["40% increase in productivity", "60% reduction in processing time", "$2M annual cost savings"],
    image: "/placeholder.svg?height=300&width=400",
    slug: "global-manufacturing-digital-transformation",
  },
  {
    id: 2,
    title: "Strategic Restructuring for FinTech Startup",
    client: "FinanceFirst",
    industry: "Financial Services",
    challenge: "Scaling challenges and market positioning",
    results: ["300% revenue growth", "Expanded to 5 new markets", "Series B funding secured"],
    image: "/placeholder.svg?height=300&width=400",
    slug: "fintech-strategic-restructuring",
  },
  {
    id: 3,
    title: "Change Management for Healthcare Network",
    client: "HealthCare Plus",
    industry: "Healthcare",
    challenge: "Merger integration and cultural alignment",
    results: ["95% employee retention", "Seamless system integration", "20% cost reduction"],
    image: "/placeholder.svg?height=300&width=400",
    slug: "healthcare-change-management",
  },
]

export default function FeaturedCaseStudies() {
  return (
    <section className="py-20 bg-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-secondary-900 sm:text-4xl">Success Stories</h2>
          <p className="mt-4 text-lg text-secondary-600 max-w-3xl mx-auto">
            Discover how we've helped organizations across industries achieve transformational results.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featuredCaseStudies.map((study) => (
            <Card key={study.id} className="border-secondary-200 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video relative">
                <Image src={study.image || "/placeholder.svg"} alt={study.title} fill className="object-cover" />
              </div>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className="bg-primary-100 text-primary-800">
                    {study.industry}
                  </Badge>
                </div>
                <CardTitle className="text-xl font-semibold text-secondary-900 line-clamp-2">{study.title}</CardTitle>
                <CardDescription className="text-secondary-600">{study.client}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <h4 className="font-medium text-secondary-900 mb-2 flex items-center">
                    <TrendingUp className="h-4 w-4 mr-2 text-primary-600" />
                    Key Results
                  </h4>
                  <ul className="space-y-1">
                    {study.results.slice(0, 2).map((result, index) => (
                      <li key={index} className="text-sm text-secondary-600">
                        • {result}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href={`/case-studies/${study.slug}`}>
                  <Button
                    variant="ghost"
                    className="w-full text-primary-600 hover:text-primary-700 hover:bg-primary-50"
                  >
                    Read Full Case Study
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/case-studies">
            <Button size="lg" variant="outline" className="border-primary-200 text-primary-700 hover:bg-primary-50">
              View All Case Studies
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
