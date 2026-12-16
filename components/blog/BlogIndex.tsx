import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { formatDate } from 'v0-cms/react'
import type { BlogEntry } from '@/lib/blogs'

interface BlogIndexProps {
  posts: BlogEntry[]
}

export function BlogIndex({ posts }: BlogIndexProps) {
  return (
    <section>
      <Link href="/" className="text-sm text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground">
        Back to portfolio
      </Link>
      <header className="mb-12 mt-8 border-b border-border pb-8">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">Writing &amp; notes</p>
        <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-6xl">Ideas in progress.</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          Technical deep dives on AI, machine learning, and building useful software.
        </p>
      </header>

      {posts.length > 0 ? (
        <div className="flex flex-col divide-y divide-border">
          {posts.map((post, index) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group grid gap-4 py-7 transition-colors md:grid-cols-[5rem_minmax(0,1fr)_12rem_auto] md:items-start md:gap-8"
            >
              <span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h2 className="text-pretty text-xl font-semibold leading-snug text-foreground transition-colors group-hover:text-muted-foreground md:text-2xl">
                  {post.title}
                </h2>
                {post.data.description && (
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                    {post.data.description}
                  </p>
                )}
                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground">
                  <span>{post.data.author}</span>
                  {post.data.date && <><span aria-hidden="true">·</span><time dateTime={post.data.date}>{formatDate(post.data.date)}</time></>}
                  {post.data.readingTime && <><span aria-hidden="true">·</span><span>{post.data.readingTime}</span></>}
                </div>
                {post.data.tags.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Topics">
                    {post.data.tags.map((tag) => (
                      <li key={tag} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{tag}</li>
                    ))}
                  </ul>
                )}
              </div>
              {post.data.image && (
                <div className="overflow-hidden rounded-md border border-border">
                  <Image
                    src={post.data.image}
                    alt={`Cover image for ${post.title}`}
                    width={720}
                    height={405}
                    unoptimized
                    sizes="(min-width: 768px) 192px, 100vw"
                    className="h-auto w-full object-cover transition-transform group-hover:scale-[1.02]"
                  />
                </div>
              )}
              <ArrowRight aria-hidden="true" className="hidden size-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground md:block" />
            </Link>
          ))}
        </div>
      ) : (
        <p className="border-y border-border py-8 text-muted-foreground">New writing is on the way.</p>
      )}
    </section>
  )
}
