import { defineField, defineType } from 'sanity'

export const siteSettingsType = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Site title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Site description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'navigation',
      title: 'Navigation links',
      description: 'Links shown in the header. Drag to reorder.',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {
              name: 'label',
              title: 'Label',
              type: 'string',
              validation: (rule) => rule.required(),
            },
            {
              name: 'href',
              title: 'URL',
              type: 'string',
              description: 'Use a relative path (e.g. /collections) or a full URL for external links.',
              validation: (rule) => rule.required(),
            },
            {
              name: 'newWindow',
              title: 'Open in new tab',
              type: 'boolean',
              initialValue: false,
            },
          ],
          preview: {
            select: { title: 'label', subtitle: 'href' },
          },
        },
      ],
    }),
    defineField({
      name: 'footer',
      title: 'Footer',
      type: 'object',
      fields: [
        {
          name: 'links',
          title: 'Footer links',
          type: 'array',
          of: [
            {
              type: 'object',
              fields: [
                { name: 'label', title: 'Label', type: 'string', validation: (r) => r.required() },
                { name: 'href', title: 'URL', type: 'string', validation: (r) => r.required() },
              ],
              preview: {
                select: { title: 'label', subtitle: 'href' },
              },
            },
          ],
        },
        {
          name: 'copyright',
          title: 'Copyright text',
          type: 'string',
        },
      ],
    }),
  ],
  preview: {
    select: { title: 'title' },
  },
})
