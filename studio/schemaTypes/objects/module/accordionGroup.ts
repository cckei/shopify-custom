import { defineField, defineType } from 'sanity'

export const accordionGroupModuleType = defineType({
  name: 'accordionGroup',
  title: 'Accordion group',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'portableTextSimple',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: 'title' },
    prepare({ title }) {
      return { title: title ?? 'Accordion group', subtitle: 'Accordion group' }
    },
  },
})
