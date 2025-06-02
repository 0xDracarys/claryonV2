import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Linkedin } from "lucide-react"

// Mock team data - will be replaced with Wagtail API
const teamMembers = [
  {
    id: 1,
    name: "David Claryon",
    role: "Managing Partner",
    bio: "20+ years of strategic consulting experience across Fortune 500 companies.",
    image: "/placeholder.svg?height=300&width=300",
    linkedin: "https://linkedin.com/in/davidclaryon",
  },
  {
    id: 2,
    name: "Jennifer Walsh",
    role: "Senior Partner, Digital Transformation",
    bio: "Expert in digital strategy and technology implementation with 15 years of experience.",
    image: "/placeholder.svg?height=300&width=300",
    linkedin: "https://linkedin.com/in/jenniferwalsh",
  },
  {
    id: 3,
    name: "Robert Kim",
    role: "Partner, Operations",
    bio: "Operational excellence specialist with proven track record in process optimization.",
    image: "/placeholder.svg?height=300&width=300",
    linkedin: "https://linkedin.com/in/robertkim",
  },
  {
    id: 4,
    name: "Maria Santos",
    role: "Partner, Change Management",
    bio: "Change management expert helping organizations navigate complex transformations.",
    image: "/placeholder.svg?height=300&width=300",
    linkedin: "https://linkedin.com/in/mariasantos",
  },
]

export default function TeamSection() {
  return (
    <section className="py-20 bg-white" id="team">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-secondary-900 sm:text-4xl">Meet Our Team</h2>
          <p className="mt-4 text-lg text-secondary-600 max-w-3xl mx-auto">
            Our experienced consultants bring decades of expertise across industries and functional areas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member) => (
            <Card key={member.id} className="border-secondary-200 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square relative">
                <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-semibold text-secondary-900">{member.name}</h3>
                    <p className="text-primary-600 font-medium text-sm">{member.role}</p>
                  </div>
                  <Link
                    href={member.linkedin}
                    className="text-secondary-400 hover:text-primary-600 transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="h-5 w-5" />
                  </Link>
                </div>
                <p className="text-secondary-600 text-sm">{member.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
