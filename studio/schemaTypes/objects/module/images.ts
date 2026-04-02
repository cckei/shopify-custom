import { defineArrayMember, defineField, defineType } from 'sanity'

// Contains one or two imageFeature objects side by side.
export const imagesModuleType = defineType({
  name: 'images',
  title: 'Images',
  type: 'object',
  fields: [
    defineField({
      name: 'imageFeatures',
      title: 'Images',
      type: 'array',
      of: [defineArrayMember({ type: 'imageFeature' })],
      validation: (Rule) => Rule.required().min(1).max(2),
    }),
    defineField({
      name: 'fullWidth',
      title: 'Full width',
      type: 'boolean',
      description: 'Display a single image at full width on larger screens',
      initialValue: false,
      hidden: ({ parent }) => parent?.imageFeatures?.length > 1,
    }),
    defineField({
      name: 'verticalAlign',
      title: 'Vertical alignment',
      type: 'string',
      initialValue: 'top',
      options: {
        direction: 'horizontal',
        layout: 'radio',
        list: [
          { title: 'Top', value: 'top' },
          { title: 'Center', value: 'center' },
          { title: 'Bottom', value: 'bottom' },
        ],
      },
      hidden: ({ parent }) => !parent?.imageFeatures || parent?.imageFeatures?.length < 2,
    }),
  ],
  preview: {
    select: { images: 'imageFeatures' },
    prepare({ images }) {
      const count = images?.length ?? 0
      return {
        title: count === 1 ? '1 image' : `${count} images`,
        subtitle: 'Images',
      }
    },
  },
})
