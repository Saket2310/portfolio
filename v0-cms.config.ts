import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    portfolio: defineCollection({
      label: 'Portfolio',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string(),
        firstName: z.string(),
        lastName: z.string(),
        tagline: z.string(),
        aboutOne: fields.textarea(),
        aboutTwo: fields.textarea(),
        email: fields.email(),
        phone: z.string(),
        linkedin: fields.url(),
        github: fields.url(),
        stack: z.array(z.string()),
        specialties: z.array(z.string()),
        skills: z.array(z.object({ name: z.string(), category: z.string() })),
        experience: z.array(z.object({ role: z.string(), company: z.string(), period: z.string(), description: fields.textarea() })),
        education: z.string(),
        certifications: z.array(z.string()),
        publication: z.string(),
        publicationUrl: fields.url(),
        projects: z.array(z.object({ title: z.string(), description: fields.textarea(), tags: z.array(z.string()) })),
      }),
    }),
  },
})
