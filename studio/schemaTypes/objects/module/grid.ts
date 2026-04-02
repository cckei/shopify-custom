import { defineArrayMember, defineField, defineType } from 'sanity'

export const gridModuleType = defineType({
  name: 'grid',
  title: 'Grid',
  type: 'object',
  fields: [
    defineField({
      name: 'items',
      title: 'Items',
      type: 'array',
      of: [defineArrayMember({ type: 'gridItem' })],
      validation: (Rule) => Rule.required().min(1),
    }),
  ],
  preview: {
    select: { items: 'items' },
    prepare({ items }) {
      const count = items?.length ?? 0
      return {
        title: count === 1 ? '1 item' : `${count} items`,
        subtitle: 'Grid',
      }
    },
  },
})
