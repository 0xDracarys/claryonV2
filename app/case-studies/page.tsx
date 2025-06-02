import CaseStudiesHero from "@/components/case-studies-hero"
import CaseStudiesList from "@/components/case-studies-list"
import CaseStudiesFilter from "@/components/case-studies-filter"

export default function CaseStudiesPage() {
  return (
    <main>
      <CaseStudiesHero />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <CaseStudiesFilter />
        <CaseStudiesList />
      </div>
    </main>
  )
}
