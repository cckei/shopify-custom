import { defineField, defineType } from 'sanity'

// Singleton document — one of each module type with sample content.
// Used by editors to preview and test every available module.
export const moduleShowcaseType = defineType({
  name: 'moduleShowcase',
  title: 'Module Showcase',
  type: 'document',
  __experimental_actions: ['update', 'publish'],
  fields: [
    defineField({ name: 'title', type: 'string', hidden: true, initialValue: 'Module Showcase' }),

    // ── 1. Callout ────────────────────────────────────────────────────────
    descriptionField('s_callout', '① Callout',
      'A full-width pull-quote. Up to ~120 characters, optional CTA link.'),
    defineField({ name: 'callout', title: 'Sample callout', type: 'callout' }),

    // ── 2. Accordion ──────────────────────────────────────────────────────
    descriptionField('s_accordion', '② Accordion',
      'One or more expandable groups, each with a title and rich-text body.'),
    defineField({ name: 'accordion', title: 'Sample accordion', type: 'accordion' }),

    // ── 3. Image Feature ─────────────────────────────────────────────────
    descriptionField('s_imageFeature', '③ Image Feature',
      'A heading + image in three variants: Simple, Caption, or Call-to-action overlay.'),
    defineField({ name: 'imageFeature', title: 'Sample image feature', type: 'imageFeature' }),

    // ── 4. Images ─────────────────────────────────────────────────────────
    descriptionField('s_images', '④ Images',
      'One or two images side-by-side with optional full-width and vertical alignment controls.'),
    defineField({ name: 'images', title: 'Sample images', type: 'images' }),

    // ── 5. Call to Action ────────────────────────────────────────────────
    descriptionField('s_callToAction', '⑤ Call to Action',
      'Split layout (content left or right) with title, body, link, and an image.'),
    defineField({ name: 'callToAction', title: 'Sample call to action', type: 'callToAction' }),

    // ── 6. Grid ──────────────────────────────────────────────────────────
    descriptionField('s_grid', '⑥ Grid',
      'A card grid where each item has a title, image, and optional rich-text body.'),
    defineField({ name: 'grid', title: 'Sample grid', type: 'grid' }),

    // ── 7. Collection Reference ──────────────────────────────────────────
    descriptionField('s_collectionReference', '⑦ Collection Reference',
      'Points to a Shopify collection by handle. The web fetches live product data.'),
    defineField({ name: 'collectionReference', title: 'Sample collection reference', type: 'collectionReference' }),

    // ── 8. Product Features ──────────────────────────────────────────────
    descriptionField('s_productFeatures', '⑧ Product Features',
      'Showcases 1–4 Shopify products (by handle) in card or pill layout.'),
    defineField({ name: 'productFeatures', title: 'Sample product features', type: 'productFeatures' }),

    // ── 9. Instagram ─────────────────────────────────────────────────────
    descriptionField('s_instagram', '⑨ Instagram',
      'Embeds a public Instagram post by URL.'),
    defineField({ name: 'instagram', title: 'Sample instagram', type: 'instagram' }),
  ],
  preview: {
    prepare() {
      return { title: 'Module Showcase' }
    },
  },
})

// Helper: read-only string field used as a section label in the studio UI
function descriptionField(name: string, title: string, description: string) {
  return defineField({
    name,
    title,
    type: 'string',
    initialValue: description,
    readOnly: true,
    // hide the edit icon so it reads purely as a label
    components: {
      input: (props) => props.renderDefault({ ...props, readOnly: true }),
    },
  })
}
