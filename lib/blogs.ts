import { cms } from '@/lib/cms'

export type BlogEntry = Awaited<ReturnType<typeof cms.getEntries<'blogs'>>>[number]

export async function getBlogPosts() {
  const entries = await cms.getEntries('blogs')

  return entries
    .filter((entry) => entry.data.status === 'published')
    .sort((first, second) => {
      const dateOrder = (second.data.date ?? '').localeCompare(first.data.date ?? '')
      return dateOrder || first.title.localeCompare(second.title)
    })
}

export async function getBlogPost(slug: string) {
  const entry = await cms.getEntry('blogs', slug)

  if (!entry || entry.data.status !== 'published') {
    return null
  }

  return entry
}
