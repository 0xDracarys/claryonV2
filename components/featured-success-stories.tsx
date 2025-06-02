import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Quote } from "lucide-react"

const successStories = [
  {
    id: 1,
    title: "Successful EU Work Permit for Indian Software Engineer",
    category: "HR Services",
    client: "Rajesh P.",
    challenge: "Complex work permit application for Lithuania with tight deadline",
    outcome: "Work permit approved in 6 weeks, successful relocation to Vilnius",
    testimonial:
      "Claryon Group made my dream of working in Europe a reality. Their expertise in EU immigration law was invaluable.",
    service_type: "hr",
  },
  {
    id: 2,
    title: "Criminal Defense Case - Charges Dismissed",
    category: "Legal Services",
    client: "Anonymous Client",
    challenge: "Serious criminal charges with potential deportation consequences",
    outcome: "All charges dismissed, client's residency status protected",
    testimonial: "Professional, discreet, and incredibly effective. I couldn't have asked for better representation.",
    service_type: "legal",
  },
  {
    id: 3,
    title: "University Placement Success - Medical Studies",
    category: "Education Consulting",
    client: "Priya S.",
    challenge: "Competitive medical school admission from India to Lithuania",
    outcome: "Accepted to top medical university with scholarship support",
    testimonial:
      "The guidance I received was exceptional. They helped me navigate the entire application process seamlessly.",
    service_type: "education",
  },
]

const categoryColors = {
  "Legal Services": "bg-blue-100 text-blue-800",
  "HR Services": "bg-green-100 text-green-800",
  "Education Consulting": "bg-purple-100 text-purple-800",
  "Business Consulting": "bg-orange-100 text-orange-800",
}

export default function FeaturedSuccessStories() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-secondary-900 sm:text-4xl">Success Stories</h2>
          <p className="mt-4 text-lg text-secondary-600 max-w-3xl mx-auto">
            Real results for real people. See how we've helped clients achieve their goals across our service areas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {successStories.map((story) => (
            <Card key={story.id} className="border-secondary-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary" className={categoryColors[story.category as keyof typeof categoryColors]}>
                    {story.category}
                  </Badge>
                </div>
                <CardTitle className="text-lg font-semibold text-secondary-900 line-clamp-2">{story.title}</CardTitle>
                <CardDescription className="text-secondary-600">Client: {story.client}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-secondary-900 mb-1">Challenge:</h4>
                    <p className="text-sm text-secondary-600">{story.challenge}</p>
                  </div>

                  <div>
                    <h4 className="font-medium text-secondary-900 mb-1">Outcome:</h4>
                    <p className="text-sm text-secondary-600">{story.outcome}</p>
                  </div>

                  <div className="bg-secondary-50 p-4 rounded-lg">
                    <Quote className="h-4 w-4 text-primary-600 mb-2" />
                    <p className="text-sm text-secondary-700 italic">"{story.testimonial}"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/success-stories">
            <Button size="lg" variant="outline" className="border-primary-200 text-primary-700 hover:bg-primary-50">
              View All Success Stories
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
