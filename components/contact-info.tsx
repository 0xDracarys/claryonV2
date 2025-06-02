import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Phone, Mail, Calendar, Clock } from "lucide-react"

export default function ContactInfo() {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-secondary-900">Contact Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-start space-x-4">
            <MapPin className="w-6 h-6 text-primary-600 mt-1" />
            <div>
              <h3 className="font-semibold text-secondary-900">Headquarters</h3>
              <p className="text-secondary-600">
                123 Business District
                <br />
                Suite 500
                <br />
                New York, NY 10001
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <Phone className="w-6 h-6 text-primary-600 mt-1" />
            <div>
              <h3 className="font-semibold text-secondary-900">Phone</h3>
              <p className="text-secondary-600">+1 (555) 123-4567</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <Mail className="w-6 h-6 text-primary-600 mt-1" />
            <div>
              <h3 className="font-semibold text-secondary-900">Email</h3>
              <p className="text-secondary-600">contact@claryongroup.com</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <Clock className="w-6 h-6 text-primary-600 mt-1" />
            <div>
              <h3 className="font-semibold text-secondary-900">Business Hours</h3>
              <p className="text-secondary-600">
                Monday - Friday: 9:00 AM - 6:00 PM EST
                <br />
                Saturday: 10:00 AM - 2:00 PM EST
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-secondary-900">Schedule a Consultation</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-secondary-600 mb-6">
            Book a complimentary 30-minute consultation to discuss your specific needs and how we can help.
          </p>
          <Button className="w-full bg-primary-600 hover:bg-primary-700 text-white">
            <Calendar className="w-4 h-4 mr-2" />
            Schedule Consultation
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
