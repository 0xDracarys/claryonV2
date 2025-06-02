import BlogCard from "./blog-card"

interface BlogPost {
  id: number
  title: string
  summary: string
  date: string
  slug: string
  imageUrl: string
  author: string
  category: string
}

interface BlogListProps {
  blogPosts: BlogPost[]
}

export default function BlogList({ blogPosts }: BlogListProps) {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <BlogCard key={post.id} {...post} />
          ))}
        </div>
      </div>
    </section>
  )
}
