import type { Metadata } from 'next'
import { Footer } from '@/components/Footer'
import { Navigation } from '@/components/Navigation'
import { BlogIndex } from '@/components/blog/BlogIndex'
import { getBlogPosts } from '@/lib/blogs'

export const metadata: Metadata = {
  title: 'Writing | Fareha Aslam',
  description: 'Technical writing about AI, machine learning, local inference, and software engineering by Fareha Aslam.',
}

export default async function BlogPage() {
  const posts = await getBlogPosts()

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="mx-auto max-w-5xl px-6 pb-20 pt-32 md:px-8">
        <BlogIndex posts={posts} />
      </main>
      <Footer />
    </div>
  )
}
