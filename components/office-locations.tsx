import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Phone, Mail } from "lucide-react"

const offices = [
  {
    city: "New York",
    address: "123 Business District, Suite 500, New York, NY 10001",
    phone: "+1 (555) 123-4567",
    email: "ny@claryongroup.com",
    isHeadquarters: true,
  },
  {
    city: "London",
    address: "45 Financial Square, London EC2M 7PY, United Kingdom",
    phone: "+44 20 7123 4567",
    email: "london@claryongroup.com",
    isHeadquarters: false,
  },
  {
    city: "Singapore",
    address: "1 Marina Boulevard, Singapore 018989",
    phone: "+65 6123 4567",
    email: "singapore@claryongroup.com",
    isHeadquarters: false,
  },
]

export default function OfficeLocations() {
  return (
    <section className="py-20 bg-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-secondary-900 sm:text-4xl">Our Locations</h2>
          <p className="mt-4 text-lg text-secondary-600">Global presence to serve clients worldwide</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offices.map((office) => (
            <Card key={office.city} className="border-secondary-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-secondary-900 flex items-center">
                  {office.city}
                  {office.isHeadquarters && (
                    <span className="ml-2 text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded-full">
                      Headquarters
                    </span>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-primary-600 mt-0.5" />
                  <p className="text-secondary-600 text-sm">{office.address}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-primary-600" />
                  <p className="text-secondary-600 text-sm">{office.phone}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-primary-600" />
                  <p className="text-secondary-600 text-sm">{office.email}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
