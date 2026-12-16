import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import type { BlogEntry } from '@/lib/blogs'

interface BlogSectionProps {
  posts: BlogEntry[]
}

export function BlogSection({ posts }: BlogSectionProps) {
  const recentPosts = posts.slice(0, 3)

  return (
    <section id="blogs" className="flex flex-col gap-4">
      <div>
        <h2 className="mb-2 text-2xl font-bold text-foreground text-balance md:text-3xl">Writing</h2>
        <div className="h-1 w-16 rounded-full bg-primary" />
      </div>

      <div className="flex flex-col gap-3">
        {recentPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex items-center justify-between gap-4 rounded-lg border border-border bg-background/50 p-4 transition-colors hover:border-foreground/20 hover:bg-background/80"
          >
            <span className="text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground">
              {post.title}
            </span>
            <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
          </Link>
        ))}
      </div>

      <Link href="/blog" className="inline-flex items-center gap-2 self-start text-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground">
        Browse all writing
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </section>
  )
}
