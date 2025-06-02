import { TrendingUp, Users, Award, Clock } from "lucide-react"

interface Stat {
  value: string
  label: string
}

interface StatsSectionProps {
  stats: Stat[]
}

const icons = [TrendingUp, Users, Award, Clock]

export default function StatsSection({ stats }: StatsSectionProps) {
  return (
    <section className="py-16 bg-primary-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = icons[index % icons.length]
            return (
              <div key={index} className="text-center">
                <div className="mx-auto w-12 h-12 bg-primary-500 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-primary-100">{stat.label}</div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
