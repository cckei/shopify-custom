import { defineArrayMember, defineField, defineType } from 'sanity'

export const callToActionModuleType = defineType({
  name: 'callToAction',
  title: 'Call to action',
  type: 'object',
  fieldsets: [{ name: 'copy', title: 'Copy' }],
  fields: [
    defineField({
      name: 'layout',
      title: 'Layout',
      type: 'string',
      initialValue: 'left',
      options: {
        direction: 'horizontal',
        layout: 'radio',
        list: [
          { title: 'Content / Copy', value: 'left' },
          { title: 'Copy / Content', value: 'right' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
      fieldset: 'copy',
    }),
    defineField({
      name: 'body',
      title: 'Body text',
      type: 'text',
      rows: 2,
      fieldset: 'copy',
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
      fieldset: 'copy',
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
      fields: [
        { name: 'alt', type: 'string', title: 'Alt text', validation: (r) => r.required() },
      ],
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: 'title', media: 'image' },
    prepare({ title, media }) {
      return { title, subtitle: 'Call to action', media }
    },
  },
})
