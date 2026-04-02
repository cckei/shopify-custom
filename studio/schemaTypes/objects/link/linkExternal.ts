import { defineField, defineType } from 'sanity'

export const linkExternalType = defineType({
  name: 'linkExternal',
  title: 'External Link',
  type: 'object',
  fields: [
    defineField({
      name: 'url',
      title: 'URL',
      type: 'url',
      validation: (Rule) => Rule.required().uri({ scheme: ['http', 'https', 'mailto', 'tel'] }),
    }),
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
    }),
    defineField({
      name: 'newWindow',
      title: 'Open in new window',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  preview: {
    select: { url: 'url', label: 'label' },
    prepare({ url, label }) {
      return { title: label ?? url, subtitle: 'External link' }
    },
  },
})
