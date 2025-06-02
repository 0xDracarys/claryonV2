import HeroSection from "@/components/hero-section"
import ServicesOverview from "@/components/services-overview"
import WhyChooseUs from "@/components/why-choose-us"
import FeaturedSuccessStories from "@/components/featured-success-stories"
import StatsSection from "@/components/stats-section"
import CTASection from "@/components/cta-section"

// Mock data for Claryon Group's actual business
const heroData = {
  headline: "Your Trusted Partner Across Legal, HR, Education & Business",
  subheadline:
    "Claryon Group provides comprehensive professional services to individuals and businesses across the EU and beyond. From immigration law to international talent acquisition, education consulting to business mentorship.",
  ctaText: "Book Free Consultation",
  ctaLink: "/contact",
  secondaryCta: "Explore Services",
  secondaryCtaLink: "/services",
}

const statsData = [
  { value: "1000+", label: "Clients Served" },
  { value: "95%", label: "Success Rate" },
  { value: "4", label: "Core Service Areas" },
  { value: "15+", label: "EU Countries Covered" },
]

export default function HomePage() {
  return (
    <main>
      <HeroSection {...heroData} />
      <ServicesOverview />
      <WhyChooseUs />
      <StatsSection stats={statsData} />
      <FeaturedSuccessStories />
      <CTASection />
    </main>
  )
}
