import { defineArrayMember, defineField, defineType } from 'sanity'

export const accordionModuleType = defineType({
  name: 'accordion',
  title: 'Accordion',
  type: 'object',
  fields: [
    defineField({
      name: 'groups',
      title: 'Groups',
      type: 'array',
      of: [defineArrayMember({ type: 'accordionGroup' })],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {
    select: { groups: 'groups' },
    prepare({ groups }) {
      const count = groups?.length ?? 0
      return {
        title: count === 1 ? '1 group' : `${count} groups`,
        subtitle: 'Accordion',
      }
    },
  },
})
