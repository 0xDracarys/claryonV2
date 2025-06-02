import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Value {
  title: string
  description: string
}

interface CompanyValuesProps {
  values: Value[]
}

export default function CompanyValues({ values }: CompanyValuesProps) {
  return (
    <section className="py-20 bg-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-secondary-900 sm:text-4xl">Our Core Values</h2>
          <p className="mt-4 text-lg text-secondary-600">The principles that guide everything we do</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <Card key={index} className="border-secondary-200 text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-secondary-900">{value.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-secondary-600">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
