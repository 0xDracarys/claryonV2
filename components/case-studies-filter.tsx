"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

const industries = ["All", "Financial Services", "Healthcare", "Manufacturing", "Technology", "Retail"]
const services = ["All", "Strategic Planning", "Digital Transformation", "Change Management", "Operational Excellence"]

export default function CaseStudiesFilter() {
  const [selectedIndustry, setSelectedIndustry] = useState("All")
  const [selectedService, setSelectedService] = useState("All")

  return (
    <div className="mb-12">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-secondary-900 mb-4">Filter by Industry</h3>
        <div className="flex flex-wrap gap-2">
          {industries.map((industry) => (
            <Button
              key={industry}
              variant={selectedIndustry === industry ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedIndustry(industry)}
              className={selectedIndustry === industry ? "bg-primary-600 hover:bg-primary-700" : ""}
            >
              {industry}
            </Button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-secondary-900 mb-4">Filter by Service</h3>
        <div className="flex flex-wrap gap-2">
          {services.map((service) => (
            <Button
              key={service}
              variant={selectedService === service ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedService(service)}
              className={selectedService === service ? "bg-primary-600 hover:bg-primary-700" : ""}
            >
              {service}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
