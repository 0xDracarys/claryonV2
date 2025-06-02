"use client"

import Link from "next/link"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Send, CheckCircle } from "lucide-react"
import type { ContactSubmission } from "@/lib/types"

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactSubmission>({
    name: "",
    email: "",
    phone: "",
    company: "",
    service_interest: "legal",
    message: "",
    preferred_language: "english",
    consultation_type: "phone",
  })
  const [gdprConsent, setGdprConsent] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSelectChange = (field: string) => (value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!gdprConsent) {
      alert("Please accept the privacy policy to continue.")
      return
    }

    setIsSubmitting(true)

    try {
      // Replace with actual API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setIsSubmitted(true)

      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false)
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          service_interest: "legal",
          message: "",
          preferred_language: "english",
          consultation_type: "phone",
        })
        setGdprConsent(false)
      }, 3000)
    } catch (error) {
      console.error("Form submission error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <CheckCircle className="h-16 w-16 text-primary-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-secondary-900 mb-2">Thank you for your inquiry!</h3>
          <p className="text-secondary-600">We'll contact you within 24 hours to schedule your free consultation.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-secondary-900">Get Your Free Consultation</CardTitle>
        <p className="text-secondary-600">Tell us about your needs and we'll connect you with the right specialist.</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-secondary-700 mb-2">
                Full Name *
              </label>
              <Input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className="border-secondary-300 focus:border-primary-500 focus:ring-primary-500"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-secondary-700 mb-2">
                Email Address *
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="border-secondary-300 focus:border-primary-500 focus:ring-primary-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-secondary-700 mb-2">
                Phone Number
              </label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                className="border-secondary-300 focus:border-primary-500 focus:ring-primary-500"
                placeholder="+370..."
              />
            </div>
            <div>
              <label htmlFor="company" className="block text-sm font-medium text-secondary-700 mb-2">
                Company (Optional)
              </label>
              <Input
                id="company"
                name="company"
                type="text"
                value={formData.company}
                onChange={handleChange}
                className="border-secondary-300 focus:border-primary-500 focus:ring-primary-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="service_interest" className="block text-sm font-medium text-secondary-700 mb-2">
                Service Needed *
              </label>
              <Select onValueChange={handleSelectChange("service_interest")} defaultValue="legal">
                <SelectTrigger className="border-secondary-300 focus:border-primary-500 focus:ring-primary-500">
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="legal">Legal Services</SelectItem>
                  <SelectItem value="hr">HR Services</SelectItem>
                  <SelectItem value="education">Education Consulting</SelectItem>
                  <SelectItem value="business">Business Consulting</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label htmlFor="preferred_language" className="block text-sm font-medium text-secondary-700 mb-2">
                Preferred Language
              </label>
              <Select onValueChange={handleSelectChange("preferred_language")} defaultValue="english">
                <SelectTrigger className="border-secondary-300 focus:border-primary-500 focus:ring-primary-500">
                  <SelectValue placeholder="Select language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="english">English</SelectItem>
                  <SelectItem value="lithuanian">Lithuanian</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <label htmlFor="consultation_type" className="block text-sm font-medium text-secondary-700 mb-2">
              Consultation Preference
            </label>
            <Select onValueChange={handleSelectChange("consultation_type")} defaultValue="phone">
              <SelectTrigger className="border-secondary-300 focus:border-primary-500 focus:ring-primary-500">
                <SelectValue placeholder="Select consultation type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="phone">Phone Call</SelectItem>
                <SelectItem value="video">Video Call</SelectItem>
                <SelectItem value="in-person">In-Person (Vilnius)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-secondary-700 mb-2">
              Tell us about your situation *
            </label>
            <Textarea
              id="message"
              name="message"
              rows={5}
              required
              value={formData.message}
              onChange={handleChange}
              className="border-secondary-300 focus:border-primary-500 focus:ring-primary-500"
              placeholder="Please describe your situation, timeline, and any specific questions you have..."
            />
          </div>

          <div className="flex items-start space-x-2">
            <Checkbox
              id="gdpr-consent"
              checked={gdprConsent}
              onCheckedChange={(checked) => setGdprConsent(checked as boolean)}
              className="mt-1"
            />
            <label htmlFor="gdpr-consent" className="text-sm text-secondary-600">
              I agree to the processing of my personal data in accordance with the{" "}
              <Link href="/privacy-policy" className="text-primary-600 hover:underline">
                Privacy Policy
              </Link>{" "}
              and GDPR regulations. *
            </label>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting || !gdprConsent}
            className="w-full bg-primary-600 hover:bg-primary-700 text-white"
          >
            {isSubmitting ? (
              "Sending..."
            ) : (
              <>
                Send Inquiry
                <Send className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>

          <p className="text-xs text-secondary-500 text-center">
            Free consultation • Response within 24 hours • GDPR compliant
          </p>
        </form>
      </CardContent>
    </Card>
  )
}
