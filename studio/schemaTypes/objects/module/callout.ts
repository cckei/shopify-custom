import { defineArrayMember, defineField, defineType } from 'sanity'

export const calloutModuleType = defineType({
  name: 'callout',
  title: 'Callout',
  type: 'object',
  fields: [
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 2,
      validation: (Rule) => [
        Rule.required(),
        Rule.max(120).warning('Callout text works best under 120 characters.'),
      ],
    }),
    defineField({
      name: 'link',
      title: 'Link (optional)',
      type: 'array',
      of: [
        defineArrayMember({ type: 'linkInternal' }),
        defineArrayMember({ type: 'linkExternal' }),
      ],
      validation: (Rule) => Rule.max(1),
    }),
  ],
  preview: {
    select: { text: 'text' },
    prepare({ text }) {
      return { title: text, subtitle: 'Callout' }
    },
  },
})
