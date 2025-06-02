import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Value {
  title: string
  description: string
}

interface MissionSectionProps {
  title: string
  content: string
  values: Value[]
}

export default function MissionSection({ title, content, values }: MissionSectionProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl mb-8">{title}</h1>
          <p className="text-lg text-slate-600 leading-relaxed">{content}</p>
        </div>

        <div className="mt-20">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="border-slate-200 text-center">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-slate-900">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
