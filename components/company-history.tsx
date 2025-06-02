import { Card, CardContent } from "@/components/ui/card"

const milestones = [
  {
    year: "2009",
    title: "Company Founded",
    description: "Claryon Group established with a vision to transform strategic consulting.",
  },
  {
    year: "2012",
    title: "First Major Client",
    description: "Secured partnership with Fortune 500 manufacturing company.",
  },
  {
    year: "2015",
    title: "Digital Practice Launch",
    description: "Expanded services to include digital transformation consulting.",
  },
  {
    year: "2018",
    title: "International Expansion",
    description: "Opened offices in London and Singapore to serve global clients.",
  },
  {
    year: "2021",
    title: "500+ Projects Milestone",
    description: "Reached significant milestone of 500 completed projects.",
  },
  {
    year: "2024",
    title: "AI & Innovation Hub",
    description: "Launched dedicated AI and innovation consulting practice.",
  },
]

export default function CompanyHistory() {
  return (
    <section className="py-20 bg-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-secondary-900 sm:text-4xl">Our Journey</h2>
          <p className="mt-4 text-lg text-secondary-600">15 years of strategic excellence and innovation</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {milestones.map((milestone, index) => (
            <Card key={index} className="border-secondary-200 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="text-2xl font-bold text-primary-600 mb-2">{milestone.year}</div>
                <h3 className="text-lg font-semibold text-secondary-900 mb-2">{milestone.title}</h3>
                <p className="text-secondary-600">{milestone.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
