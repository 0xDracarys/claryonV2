import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, TrendingUp } from "lucide-react"

// Mock case studies data - will be replaced with Wagtail API
const caseStudies = [
  {
    id: 1,
    title: "Digital Transformation at Global Manufacturing Corp",
    client: "Global Manufacturing Corp",
    industry: "Manufacturing",
    service: "Digital Transformation",
    challenge: "Legacy systems hindering operational efficiency and data visibility",
    results: ["40% increase in productivity", "60% reduction in processing time", "$2M annual cost savings"],
    image: "/placeholder.svg?height=300&width=400",
    slug: "global-manufacturing-digital-transformation",
  },
  {
    id: 2,
    title: "Strategic Restructuring for FinTech Startup",
    client: "FinanceFirst",
    industry: "Financial Services",
    service: "Strategic Planning",
    challenge: "Scaling challenges and market positioning in competitive landscape",
    results: ["300% revenue growth", "Expanded to 5 new markets", "Series B funding secured"],
    image: "/placeholder.svg?height=300&width=400",
    slug: "fintech-strategic-restructuring",
  },
  {
    id: 3,
    title: "Change Management for Healthcare Network",
    client: "HealthCare Plus",
    industry: "Healthcare",
    service: "Change Management",
    challenge: "Merger integration and cultural alignment across multiple facilities",
    results: ["95% employee retention", "Seamless system integration", "20% cost reduction"],
    image: "/placeholder.svg?height=300&width=400",
    slug: "healthcare-change-management",
  },
  {
    id: 4,
    title: "Operational Excellence in Retail Chain",
    client: "RetailMax",
    industry: "Retail",
    service: "Operational Excellence",
    challenge: "Inventory management and supply chain optimization",
    results: ["30% inventory reduction", "25% faster delivery times", "15% cost savings"],
    image: "/placeholder.svg?height=300&width=400",
    slug: "retail-operational-excellence",
  },
  {
    id: 5,
    title: "Risk Management for Financial Institution",
    client: "SecureBank",
    industry: "Financial Services",
    service: "Risk Management",
    challenge: "Regulatory compliance and risk assessment framework",
    results: ["100% compliance achieved", "50% faster risk reporting", "Enhanced security protocols"],
    image: "/placeholder.svg?height=300&width=400",
    slug: "financial-risk-management",
  },
  {
    id: 6,
    title: "Technology Modernization for Healthcare",
    client: "MedTech Solutions",
    industry: "Healthcare",
    service: "Digital Transformation",
    challenge: "Legacy IT infrastructure and patient data management",
    results: ["80% faster patient processing", "Enhanced data security", "Improved patient satisfaction"],
    image: "/placeholder.svg?height=300&width=400",
    slug: "healthcare-technology-modernization",
  },
]

export default function CaseStudiesList() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {caseStudies.map((study) => (
        <Card key={study.id} className="border-secondary-200 overflow-hidden hover:shadow-lg transition-shadow">
          <div className="aspect-video relative">
            <Image src={study.image || "/placeholder.svg"} alt={study.title} fill className="object-cover" />
          </div>
          <CardHeader>
            <div className="flex items-center justify-between mb-2">
              <Badge variant="secondary" className="bg-primary-100 text-primary-800">
                {study.industry}
              </Badge>
              <Badge variant="outline" className="border-secondary-300">
                {study.service}
              </Badge>
            </div>
            <CardTitle className="text-xl font-semibold text-secondary-900 line-clamp-2">{study.title}</CardTitle>
            <CardDescription className="text-secondary-600">{study.client}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <h4 className="font-medium text-secondary-900 mb-2">Challenge:</h4>
              <p className="text-sm text-secondary-600 mb-4">{study.challenge}</p>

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
              <Button variant="ghost" className="w-full text-primary-600 hover:text-primary-700 hover:bg-primary-50">
                Read Full Case Study
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
