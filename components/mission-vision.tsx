import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface MissionVisionProps {
  mission: string
  vision: string
  values: Array<{
    title: string
    description: string
  }>
}

export default function MissionVision({ mission, vision }: MissionVisionProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Card className="border-primary-200">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-secondary-900">Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-secondary-600 leading-relaxed">{mission}</p>
            </CardContent>
          </Card>

          <Card className="border-primary-200">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-secondary-900">Our Vision</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-secondary-600 leading-relaxed">{vision}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
