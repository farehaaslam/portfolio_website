import { z } from 'zod'
import { defaultSchema, defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    projects: defineCollection({
      label: 'Projects',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string().min(1),
        status: z.enum(['draft', 'published']).default('published'),
        featured: z.boolean().default(false),
        tech: z.array(z.string()),
        description: z.array(z.string()),
        link: fields.url().optional(),
      }),
    }),
    'research-areas': defineCollection({
      label: 'Research Areas',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string().min(1),
        subtitle: z.string().min(1),
        order: z.number().int().default(0),
        status: z.enum(['draft', 'published']).default('published'),
        entries: z.array(
          z.object({
            title: z.string().min(1),
            authors: z.string().min(1),
            publication: z.string().min(1),
            type: z.enum(['Book', 'Paper']),
            url: fields.url().optional(),
            description: z.string().min(1),
          }),
        ),
      }),
    }),
    blogs: defineCollection({
      label: 'Blogs',
      schema: defaultSchema.extend({
        author: z.string().default('Fareha Aslam'),
        readingTime: z.string().optional(),
        externalUrl: fields.url().optional(),
      }),
    }),
  },
})
