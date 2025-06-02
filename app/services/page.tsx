import ServicesHero from "@/components/services-hero"
import ServicesList from "@/components/services-list"
import ServiceProcess from "@/components/service-process"
import IndustryExpertise from "@/components/industry-expertise"

export default function ServicesPage() {
  return (
    <main>
      <ServicesHero />
      <ServicesList />
      <ServiceProcess />
      <IndustryExpertise />
    </main>
  )
}
