// API utilities for Wagtail CMS integration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v2"

export interface PaginatedResponse<T> {
  items: T[]
  meta: {
    total_count: number
  }
}

export interface Service {
  id: number
  title: string
  // Add other properties as needed
}

export interface CaseStudy {
  id: number
  title: string
  // Add other properties as needed
}

export interface TeamMember {
  id: number
  title: string
  // Add other properties as needed
}

export interface ContactSubmission {
  name: string
  email: string
  message: string
}

export async function fetchWithPagination<T>(
  endpoint: string,
  cursor?: string,
  limit = 10,
): Promise<PaginatedResponse<T>> {
  const params = new URLSearchParams({
    limit: limit.toString(),
    ...(cursor && { cursor }),
  })

  const response = await fetch(`${API_BASE_URL}${endpoint}?${params}`)

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`)
  }

  return response.json()
}

export async function fetchServices(cursor?: string): Promise<PaginatedResponse<Service>> {
  return fetchWithPagination<Service>("/pages/?type=services.ServicePage", cursor)
}

export async function fetchCaseStudies(cursor?: string): Promise<PaginatedResponse<CaseStudy>> {
  return fetchWithPagination<CaseStudy>("/pages/?type=case_studies.CaseStudyPage", cursor)
}

export async function fetchTeamMembers(): Promise<TeamMember[]> {
  const response = await fetch(`${API_BASE_URL}/pages/?type=about.TeamMemberPage`)
  const data = await response.json()
  return data.items || []
}

export async function submitContactForm(data: ContactSubmission): Promise<{ success: boolean; message: string }> {
  const response = await fetch(`${API_BASE_URL}/contact/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  return response.json()
}
