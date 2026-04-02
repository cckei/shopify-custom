import { defineField, defineType } from 'sanity'

export const linkInternalType = defineType({
  name: 'linkInternal',
  title: 'Internal Link',
  type: 'object',
  fields: [
    defineField({
      name: 'href',
      title: 'Path',
      type: 'string',
      description: 'Site-relative path, e.g. /products/my-product or /blog/my-post',
      validation: (Rule) =>
        Rule.required().custom((value) => {
          if (!value) return true
          if (value.startsWith('/')) return true
          return 'Path must start with /'
        }),
    }),
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
    }),
  ],
  preview: {
    select: { href: 'href', label: 'label' },
    prepare({ href, label }) {
      return { title: label ?? href, subtitle: 'Internal link' }
    },
  },
})
