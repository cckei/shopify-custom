export interface SanityImage {
  _type: 'image'
  asset: {
    _ref: string
    _type: 'reference'
  }
  alt?: string
  caption?: string
}

export interface SanitySlug {
  _type: 'slug'
  current: string
}

export interface SanityBlock {
  _type: 'block'
  _key: string
  children: Array<{
    _type: 'span'
    _key: string
    text: string
    marks: string[]
  }>
  markDefs: Array<{
    _key: string
    _type: string
    [key: string]: unknown
  }>
  style: string
}

export type PortableTextContent = SanityBlock[]

export interface HeroSection {
  _type: 'hero'
  heading: string
  subheading?: string
  cta?: {
    label: string
    href: string
  }
  image?: SanityImage
}

// ── Link types ────────────────────────────────────────────────────────────────

export interface LinkExternal {
  _type: 'linkExternal'
  url: string
  label?: string
  newWindow?: boolean
}

export interface LinkInternal {
  _type: 'linkInternal'
  href: string
  label?: string
}

export type ModuleLink = LinkExternal | LinkInternal

// ── Page Modules ──────────────────────────────────────────────────────────────

export interface CalloutModule {
  _type: 'callout'
  _key: string
  text: string
  link?: ModuleLink[]
}

export interface AccordionGroupModule {
  _type: 'accordionGroup'
  _key: string
  title: string
  body?: PortableTextContent
}

export interface AccordionModule {
  _type: 'accordion'
  _key: string
  groups: AccordionGroupModule[]
}

export interface ImageCallToAction {
  _type: 'imageCallToAction'
  title?: string
  link?: ModuleLink[]
}

export interface ImageFeatureModule {
  _type: 'imageFeature'
  _key: string
  heading: string
  image: SanityImage
  variant?: 'simple' | 'caption' | 'callToAction'
  caption?: string
  callToAction?: ImageCallToAction
  body?: PortableTextContent
}

export interface ImagesModule {
  _type: 'images'
  _key: string
  imageFeatures: ImageFeatureModule[]
  fullWidth?: boolean
  verticalAlign?: 'top' | 'center' | 'bottom'
}

export interface CallToActionModule {
  _type: 'callToAction'
  _key: string
  layout: 'left' | 'right'
  title: string
  body?: string
  link?: ModuleLink[]
  image: SanityImage
}

export interface GridItem {
  _type: 'gridItem'
  _key: string
  title: string
  image: SanityImage
  body?: PortableTextContent
}

export interface GridModule {
  _type: 'grid'
  _key: string
  items: GridItem[]
}

export interface InstagramModule {
  _type: 'instagram'
  _key: string
  url: string
  caption?: string
}

export interface CollectionReferenceModule {
  _type: 'collectionReference'
  _key: string
  collectionHandle: string
  title?: string
  showBackground?: boolean
}

export interface ProductEntry {
  _key: string
  productHandle: string
  title?: string
}

export interface ProductFeaturesModule {
  _type: 'productFeatures'
  _key: string
  heading?: string
  products: ProductEntry[]
  layout?: 'card' | 'pill'
}

export type PageSection =
  | AccordionModule
  | CalloutModule
  | CallToActionModule
  | CollectionReferenceModule
  | GridModule
  | ImageFeatureModule
  | ImagesModule
  | InstagramModule
  | ProductFeaturesModule

// ── Module Showcase (singleton) ───────────────────────────────────────────────

export interface ModuleShowcase {
  _id: string
  callout?: Omit<CalloutModule, '_key'>
  accordion?: Omit<AccordionModule, '_key'>
  imageFeature?: Omit<ImageFeatureModule, '_key'>
  images?: Omit<ImagesModule, '_key'>
  callToAction?: Omit<CallToActionModule, '_key'>
  grid?: Omit<GridModule, '_key'>
  collectionReference?: Omit<CollectionReferenceModule, '_key'>
  productFeatures?: Omit<ProductFeaturesModule, '_key'>
  instagram?: Omit<InstagramModule, '_key'>
}

// ── Documents ─────────────────────────────────────────────────────────────────

export interface SanityPage {
  _id: string
  _type: 'page'
  title: string
  slug: SanitySlug
  hero?: HeroSection
  body?: PortableTextContent
  sections?: PageSection[]
  seo?: {
    title?: string
    description?: string
  }
}

export interface SanityPost {
  _id: string
  _type: 'post'
  title: string
  slug: SanitySlug
  excerpt?: string
  mainImage?: SanityImage
  publishedAt: string
  body?: PortableTextContent
  author?: {
    name: string
    image?: SanityImage
  }
  categories?: string[]
}

export interface SiteSettings {
  _id: string
  _type: 'siteSettings'
  title: string
  description?: string
  logo?: SanityImage
  navigation: Array<{
    _key: string
    label: string
    href: string
    newWindow?: boolean
  }>
  footer?: {
    links: Array<{
      _key: string
      label: string
      href: string
    }>
    copyright?: string
  }
}
