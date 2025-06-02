import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, User } from "lucide-react"

interface BlogCardProps {
  title: string
  summary: string
  date: string
  slug: string
  imageUrl: string
  author: string
  category: string
}

export default function BlogCard({ title, summary, date, slug, imageUrl, author, category }: BlogCardProps) {
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <Card className="border-slate-200 overflow-hidden hover:shadow-lg transition-shadow">
      <div className="aspect-video relative">
        <Image src={imageUrl || "/placeholder.svg"} alt={title} fill className="object-cover" />
      </div>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between mb-2">
          <Badge variant="secondary" className="bg-blue-100 text-blue-800">
            {category}
          </Badge>
        </div>
        <h3 className="text-xl font-semibold text-slate-900 line-clamp-2">{title}</h3>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-slate-600 mb-4 line-clamp-3">{summary}</p>
        <div className="flex items-center justify-between text-sm text-slate-500 mb-4">
          <div className="flex items-center">
            <User className="h-4 w-4 mr-1" />
            {author}
          </div>
          <div className="flex items-center">
            <Calendar className="h-4 w-4 mr-1" />
            {formattedDate}
          </div>
        </div>
        <Link href={`/insights/${slug}`} className="text-blue-600 hover:text-blue-800 font-medium transition-colors">
          Read more →
        </Link>
      </CardContent>
    </Card>
  )
}
