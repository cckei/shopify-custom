import { defineArrayMember, defineField, defineType } from 'sanity'

export const imageCallToActionType = defineType({
  name: 'imageCallToAction',
  title: 'Image call to action',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'link',
      title: 'Link',
      type: 'array',
      of: [
        defineArrayMember({ type: 'linkInternal' }),
        defineArrayMember({ type: 'linkExternal' }),
      ],
      validation: (Rule) => Rule.max(1),
    }),
  ],
  preview: {
    select: { title: 'title' },
    prepare({ title }) {
      return { title: title ?? 'Image call to action', subtitle: 'CTA overlay' }
    },
  },
})
