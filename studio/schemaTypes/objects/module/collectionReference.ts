import { defineField, defineType } from 'sanity'

// Points to a Shopify collection by handle.
// The web component fetches live data from the Storefront API using this handle.
export const collectionReferenceModuleType = defineType({
  name: 'collectionReference',
  title: 'Collection',
  type: 'object',
  fields: [
    defineField({
      name: 'collectionHandle',
      title: 'Collection handle',
      type: 'string',
      description: 'The Shopify collection handle, e.g. "summer-essentials"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'title',
      title: 'Display title (optional override)',
      type: 'string',
      description: 'Falls back to the Shopify collection title if left blank',
    }),
    defineField({
      name: 'showBackground',
      title: 'Show collection image as background',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  preview: {
    select: { handle: 'collectionHandle', title: 'title' },
    prepare({ handle, title }) {
      return {
        title: title ?? handle ?? 'Collection',
        subtitle: handle ? `/${handle}` : 'Collection',
      }
    },
  },
})
