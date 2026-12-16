import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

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
  },
})
