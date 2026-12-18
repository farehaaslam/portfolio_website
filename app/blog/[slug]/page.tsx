import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BlogArticle } from '@/components/blog/BlogArticle'
import { Footer } from '@/components/Footer'
import { Navigation } from '@/components/Navigation'
import { getBlogPost, getBlogPosts } from '@/lib/blogs'

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

export const dynamicParams = false

export async function generateStaticParams() {
  const posts = await getBlogPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPost(slug)

  if (!post) {
    return { title: 'Blog post not found | Fareha Aslam' }
  }

  return {
    title: `${post.title} | Fareha Aslam`,
    description: post.data.description ?? `A technical article by ${post.data.author}.`,
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = await getBlogPost(slug)

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto max-w-3xl px-6 pb-20 pt-32 md:px-8">
        <BlogArticle post={post} />
      </main>
      <Footer />
    </div>
  )
}
