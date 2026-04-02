import { defineField, defineType } from 'sanity'

export const instagramModuleType = defineType({
  name: 'instagram',
  title: 'Instagram',
  type: 'object',
  fields: [
    defineField({
      name: 'url',
      title: 'Post URL',
      type: 'url',
      description: 'Link to a public Instagram post, e.g. https://www.instagram.com/p/XXXXX/',
      validation: (Rule) =>
        Rule.required().custom((url) => {
          if (!url) return true
          const pattern = /^https?:\/\/(www\.)?instagram\.com\/p\/[^/?#&]+/
          return pattern.test(url) ? true : 'Must be a valid Instagram post URL (/p/…)'
        }),
    }),
    defineField({
      name: 'caption',
      title: 'Caption (optional override)',
      type: 'string',
      description: 'Shown below the embed if provided',
    }),
  ],
  preview: {
    select: { url: 'url' },
    prepare({ url }) {
      return { title: url ?? 'Instagram post', subtitle: 'Instagram' }
    },
  },
})
