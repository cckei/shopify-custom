import { defineArrayMember, defineField, defineType } from 'sanity'

// Showcases up to 4 Shopify products by handle.
// The web component fetches live product data from the Storefront API.
export const productFeaturesModuleType = defineType({
  name: 'productFeatures',
  title: 'Products',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Section heading',
      type: 'string',
    }),
    defineField({
      name: 'products',
      title: 'Products',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'productEntry',
          fields: [
            defineField({
              name: 'productHandle',
              title: 'Product handle',
              type: 'string',
              description: 'The Shopify product handle, e.g. "my-product"',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'title',
              title: 'Display title (optional override)',
              type: 'string',
            }),
          ],
          preview: {
            select: { handle: 'productHandle', title: 'title' },
            prepare({ handle, title }) {
              return { title: title ?? handle ?? 'Product', subtitle: handle }
            },
          },
        }),
      ],
      validation: (Rule) => Rule.required().min(1).max(4),
    }),
    defineField({
      name: 'layout',
      title: 'Layout',
      type: 'string',
      initialValue: 'card',
      options: {
        direction: 'horizontal',
        layout: 'radio',
        list: [
          { title: 'Cards (large)', value: 'card' },
          { title: 'Pills (compact)', value: 'pill' },
        ],
      },
    }),
  ],
  preview: {
    select: { heading: 'heading', products: 'products' },
    prepare({ heading, products }) {
      const count = products?.length ?? 0
      return {
        title: heading ?? (count === 1 ? '1 product' : `${count} products`),
        subtitle: 'Products',
      }
    },
  },
})
