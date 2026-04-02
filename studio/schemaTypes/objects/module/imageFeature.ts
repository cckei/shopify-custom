import { defineField, defineType } from 'sanity'

const VARIANTS = [
  { title: 'Simple', value: 'simple' },
  { title: 'Caption', value: 'caption' },
  { title: 'Call to action', value: 'callToAction' },
]

export const imageFeatureModuleType = defineType({
  name: 'imageFeature',
  title: 'Image feature',
  type: 'object',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      validation: (Rule) => Rule.required(),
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
    defineField({
      name: 'variant',
      title: 'Variant',
      type: 'string',
      initialValue: 'simple',
      options: {
        direction: 'horizontal',
        layout: 'radio',
        list: VARIANTS,
      },
    }),
    defineField({
      name: 'caption',
      title: 'Caption',
      type: 'text',
      rows: 2,
      hidden: ({ parent }) => parent?.variant !== 'caption',
    }),
    defineField({
      name: 'callToAction',
      title: 'Call to action overlay',
      type: 'imageCallToAction',
      hidden: ({ parent }) => parent?.variant !== 'callToAction',
    }),
    defineField({
      name: 'body',
      title: 'Body text',
      type: 'portableTextSimple',
    }),
  ],
  preview: {
    select: { title: 'heading', media: 'image', variant: 'variant' },
    prepare({ title, media, variant }) {
      const label = VARIANTS.find((v) => v.value === variant)?.title ?? 'Simple'
      return { title: title ?? 'Image feature', subtitle: `Image feature · ${label}`, media }
    },
  },
})
