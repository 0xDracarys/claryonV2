import BlogList from "@/components/blog-list"

// Mock data - will be replaced with Wagtail API calls from /api/v2/pages/?type=blog.BlogPage
const blogPostsData = [
  {
    id: 1,
    title: "The Future of Digital Transformation in 2024",
    summary:
      "Explore the latest trends and technologies shaping digital transformation strategies for modern enterprises.",
    date: "2024-01-15",
    slug: "future-digital-transformation-2024",
    imageUrl: "/placeholder.svg?height=200&width=400",
    author: "Jennifer Walsh",
    category: "Digital Strategy",
  },
  {
    id: 2,
    title: "Building Resilient Supply Chains",
    summary: "Learn how to create supply chain strategies that withstand disruption and drive competitive advantage.",
    date: "2024-01-10",
    slug: "building-resilient-supply-chains",
    imageUrl: "/placeholder.svg?height=200&width=400",
    author: "Robert Kim",
    category: "Operations",
  },
  {
    id: 3,
    title: "Leading Change in Uncertain Times",
    summary:
      "Effective change management strategies for navigating uncertainty and driving organizational transformation.",
    date: "2024-01-05",
    slug: "leading-change-uncertain-times",
    imageUrl: "/placeholder.svg?height=200&width=400",
    author: "Maria Santos",
    category: "Change Management",
  },
  {
    id: 4,
    title: "Strategic Planning Best Practices",
    summary: "A comprehensive guide to developing and implementing strategic plans that deliver measurable results.",
    date: "2023-12-28",
    slug: "strategic-planning-best-practices",
    imageUrl: "/placeholder.svg?height=200&width=400",
    author: "David Claryon",
    category: "Strategy",
  },
  {
    id: 5,
    title: "Risk Management in the Digital Age",
    summary: "Understanding and mitigating modern business risks in an increasingly connected world.",
    date: "2023-12-20",
    slug: "risk-management-digital-age",
    imageUrl: "/placeholder.svg?height=200&width=400",
    author: "Lisa Chen",
    category: "Risk Management",
  },
  {
    id: 6,
    title: "Market Analysis Techniques for Growth",
    summary: "Advanced market research methodologies to identify opportunities and drive business growth.",
    date: "2023-12-15",
    slug: "market-analysis-techniques-growth",
    imageUrl: "/placeholder.svg?height=200&width=400",
    author: "Thomas Anderson",
    category: "Market Research",
  },
]

export default function InsightsPage() {
  return (
    <main className="min-h-screen bg-white">
      <div className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-slate-900 sm:text-5xl">Insights & Expertise</h1>
            <p className="mt-4 text-xl text-slate-600 max-w-3xl mx-auto">
              Stay informed with the latest insights, trends, and best practices from our consulting experts.
            </p>
          </div>
        </div>
      </div>
      <BlogList blogPosts={blogPostsData} />
    </main>
  )
}
