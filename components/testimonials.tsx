"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

interface Testimonial {
  id: number
  quote: string
  name: string
  role: string
  company: string
}

interface TestimonialsProps {
  testimonials: Testimonial[]
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  const currentTestimonial = testimonials[currentIndex]

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">What Our Clients Say</h2>
          <p className="mt-4 text-lg text-slate-600">Trusted by leading organizations worldwide</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-slate-200">
            <CardContent className="p-8 lg:p-12">
              <div className="text-center">
                <Quote className="h-12 w-12 text-blue-600 mx-auto mb-6" />
                <blockquote className="text-xl lg:text-2xl text-slate-700 font-medium mb-8">
                  "{currentTestimonial.quote}"
                </blockquote>
                <div>
                  <div className="font-semibold text-slate-900 text-lg">{currentTestimonial.name}</div>
                  <div className="text-slate-600">{currentTestimonial.role}</div>
                  <div className="text-blue-600 font-medium">{currentTestimonial.company}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-center items-center mt-8 space-x-4">
            <Button variant="outline" size="sm" onClick={prevTestimonial} className="rounded-full">
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentIndex ? "bg-blue-600" : "bg-slate-300"
                  }`}
                />
              ))}
            </div>

            <Button variant="outline" size="sm" onClick={nextTestimonial} className="rounded-full">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
