interface AboutHeroProps {
  title: string
  subtitle: string
  description: string
}

export default function AboutHero({ title, subtitle, description }: AboutHeroProps) {
  return (
    <section className="bg-gradient-to-br from-primary-50 via-white to-secondary-50 py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-secondary-900 sm:text-6xl">{title}</h1>
          <p className="mt-6 text-xl text-primary-600 font-medium">{subtitle}</p>
          <p className="mt-6 text-lg leading-8 text-secondary-600 max-w-3xl mx-auto">{description}</p>
        </div>
      </div>
    </section>
  )
}
