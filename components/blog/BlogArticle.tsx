import { ArrowLeft, ExternalLink } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Content, formatDate } from 'v0-cms/react'
import type { BlogEntry } from '@/lib/blogs'

interface BlogArticleProps {
  post: BlogEntry
}

export function BlogArticle({ post }: BlogArticleProps) {
  const hasBody = post.body.trim().length > 0

  return (
    <article>
      <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
        <ArrowLeft aria-hidden="true" className="size-4" />
        All writing
      </Link>

      <header className="mt-10 border-b border-border pb-8">
        <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-muted-foreground">
          <span>{post.data.author}</span>
          {post.data.date && <><span aria-hidden="true">·</span><time dateTime={post.data.date}>{formatDate(post.data.date)}</time></>}
          {post.data.readingTime && <><span aria-hidden="true">·</span><span>{post.data.readingTime}</span></>}
        </div>
        <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">{post.title}</h1>
        {post.data.description && (
          <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">{post.data.description}</p>
        )}
        {post.data.image && (
          <div className="mt-8 overflow-hidden rounded-lg border border-border">
            <Image
              src={post.data.image}
              alt={`Cover image for ${post.title}`}
              width={1200}
              height={675}
              unoptimized
              className="h-auto w-full object-cover"
            />
          </div>
        )}
        {post.data.tags.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Topics">
            {post.data.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{tag}</li>
            ))}
          </ul>
        )}
      </header>

      {hasBody ? (
        <Content
          markdown={post.body}
          className="mt-8 leading-8 text-muted-foreground [&_a]:text-foreground [&_a]:underline [&_a]:decoration-border [&_a]:underline-offset-4 [&_blockquote]:border-l-2 [&_blockquote]:border-border [&_blockquote]:pl-4 [&_code]:font-mono [&_code]:text-sm [&_h2]:mb-4 [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:leading-snug [&_h2]:text-foreground [&_h3]:mb-3 [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-foreground [&_li]:ml-6 [&_li]:list-disc [&_ol_li]:list-decimal [&_p]:mb-6 [&_pre]:my-6 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:border [&_pre]:border-border [&_pre]:bg-card [&_pre]:p-4 [&_pre_code]:text-sm [&_strong]:font-semibold [&_strong]:text-foreground [&_table]:my-8 [&_table]:block [&_table]:w-full [&_table]:overflow-x-auto [&_table]:border-collapse [&_th]:border [&_th]:border-border [&_th]:px-3 [&_th]:py-3 [&_th]:text-left [&_th]:text-sm [&_th]:font-semibold [&_th]:text-foreground [&_td]:border [&_td]:border-border [&_td]:px-3 [&_td]:py-3 [&_td]:text-sm [&_ul]:mb-6 [&_ul]:flex [&_ul]:flex-col [&_ul]:gap-2"
        />
      ) : (
        <div className="mt-8 rounded-lg border border-border bg-card p-6 md:p-8">
          <p className="leading-relaxed text-muted-foreground">
            The full article is published on Medium. Follow the link below to continue reading.
          </p>
        </div>
      )}

      {post.data.externalUrl && (
        <a
          href={post.data.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
        >
          {hasBody ? 'View on Medium' : 'Read the full article on Medium'}
          <ExternalLink aria-hidden="true" className="size-4" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
    </article>
  )
}
