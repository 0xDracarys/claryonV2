import AboutHero from "@/components/about-hero"
import MissionVision from "@/components/mission-vision"
import TeamSection from "@/components/team-section"
import CompanyValues from "@/components/company-values"
import CompanyHistory from "@/components/company-history"

const aboutData = {
  hero: {
    title: "About Claryon Group",
    subtitle: "Pioneering strategic excellence since 2009",
    description:
      "We are a team of seasoned consultants dedicated to helping organizations navigate complexity and achieve sustainable growth through strategic innovation and operational excellence.",
  },
  mission: {
    mission:
      "To empower organizations with strategic insights and innovative solutions that drive sustainable growth and competitive advantage.",
    vision:
      "To be the world's most trusted strategic consulting partner, known for delivering transformational results and lasting value.",
    values: [
      {
        title: "Excellence",
        description: "We pursue excellence in every engagement, delivering solutions that exceed expectations.",
      },
      {
        title: "Innovation",
        description: "We embrace cutting-edge methodologies and technologies to solve complex challenges.",
      },
      {
        title: "Integrity",
        description: "We conduct business with unwavering ethical standards and transparent communication.",
      },
      {
        title: "Partnership",
        description: "We work as true partners, invested in our clients' long-term success.",
      },
    ],
  },
}

export default function AboutPage() {
  return (
    <main>
      <AboutHero {...aboutData.hero} />
      <MissionVision {...aboutData.mission} />
      <CompanyValues values={aboutData.mission.values} />
      <TeamSection />
      <CompanyHistory />
    </main>
  )
}
