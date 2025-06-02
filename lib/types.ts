// Updated API Response Types for Claryon Group's actual business
export interface PaginatedResponse<T> {
  meta: {
    total_count: number
    has_next: boolean
    has_previous: boolean
    next_cursor?: string
    previous_cursor?: string
  }
  items: T[]
}

export interface Service {
  id: number
  title: string
  description: string
  icon: string
  slug: string
  category: "legal" | "hr" | "education" | "business"
  featured_image?: string
  created_at: string
}

export interface LegalService {
  id: number
  title: string
  description: string
  specialization: "immigration" | "criminal" | "business"
  slug: string
}

export interface SuccessStory {
  id: number
  title: string
  client_name?: string
  service_category: "legal" | "hr" | "education" | "business"
  challenge: string
  solution: string
  outcome: string
  testimonial: string
  featured_image?: string
  slug: string
  created_at: string
}

export interface TeamMember {
  id: number
  name: string
  role: string
  bio: string
  image: string
  specializations: string[]
  linkedin?: string
  email?: string
  languages: string[]
}

export interface BlogPost {
  id: number
  title: string
  excerpt: string
  content: string
  author: TeamMember
  featured_image: string
  slug: string
  published_at: string
  category: "legal-updates" | "immigration-trends" | "education-tips" | "business-insights"
  tags: string[]
}

export interface ContactSubmission {
  name: string
  email: string
  phone?: string
  company?: string
  service_interest: "legal" | "hr" | "education" | "business" | "other"
  message: string
  preferred_language?: "english" | "lithuanian"
  consultation_type?: "phone" | "video" | "in-person"
}

export interface ConsultationBooking {
  name: string
  email: string
  phone: string
  service_type: "legal" | "hr" | "education" | "business"
  preferred_date: string
  preferred_time: string
  message?: string
  language_preference: "english" | "lithuanian"
}
