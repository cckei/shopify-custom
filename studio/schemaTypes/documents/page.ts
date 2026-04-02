import { defineArrayMember, defineField, defineType } from 'sanity'

export const pageType = defineType({
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'hero',
      title: 'Hero section',
      type: 'hero',
    }),
    defineField({
      name: 'sections',
      title: 'Page sections',
      type: 'array',
      of: [
        defineArrayMember({ type: 'accordion' }),
        defineArrayMember({ type: 'callout' }),
        defineArrayMember({ type: 'callToAction' }),
        defineArrayMember({ type: 'collectionReference' }),
        defineArrayMember({ type: 'grid' }),
        defineArrayMember({ type: 'imageFeature' }),
        defineArrayMember({ type: 'images' }),
        defineArrayMember({ type: 'instagram' }),
        defineArrayMember({ type: 'productFeatures' }),
      ],
    }),
    defineField({
      name: 'body',
      title: 'Body content',
      type: 'portableText',
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        { name: 'title', title: 'SEO Title', type: 'string' },
        { name: 'description', title: 'SEO Description', type: 'text', rows: 3 },
      ],
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'slug.current' },
    prepare({ title, subtitle }) {
      return { title, subtitle: `/${subtitle}` }
    },
  },
})
