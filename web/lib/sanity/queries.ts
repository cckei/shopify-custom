import { sanityClient } from './client'
import type { SanityPage, SanityPost, SiteSettings, ModuleShowcase } from './types'

// ---- Site Settings ----

export async function getSiteSettings(): Promise<SiteSettings | null> {
  return sanityClient.fetch(
    `*[_type == "siteSettings"][0]{
      _id,
      _type,
      title,
      description,
      logo,
      navigation[]{
        _key,
        label,
        href,
        newWindow
      },
      footer{
        links[]{
          _key,
          label,
          href
        },
        copyright
      }
    }`,
    {},
    { next: { tags: ['siteSettings'] } }
  )
}

// ── Shared projection fragments ──────────────────────────────────────────────

const LINK_PROJECTION = `_type, url, href, label, newWindow`
const LINK_ARRAY = `link[]{ ${LINK_PROJECTION} }`
const IMAGE_FEATURE_PROJECTION = `
  _type, _key, heading, variant, caption, body,
  image{ ..., asset->{ _ref, _type, url } },
  callToAction{ title, link[]{ ${LINK_PROJECTION} } }
`

// ---- Pages ----

export async function getHomepage(): Promise<SanityPage | null> {
  return sanityClient.fetch(
    `*[_type == "page" && slug.current == "home"][0]{
      _id,
      _type,
      title,
      slug,
      hero{
        heading,
        subheading,
        cta,
        image
      },
      sections[]{
        _type, _key,
        _type == "callout" => { text, ${LINK_ARRAY} },
        _type == "accordion" => { groups[]{ _key, title, body } },
        _type == "imageFeature" => { ${IMAGE_FEATURE_PROJECTION} },
        _type == "images" => {
          fullWidth, verticalAlign,
          imageFeatures[]{ ${IMAGE_FEATURE_PROJECTION} }
        },
        _type == "callToAction" => {
          layout, title, body, ${LINK_ARRAY},
          image{ ..., asset->{ _ref, _type, url } }
        },
        _type == "grid" => { items[]{ _key, title, body, image{ ..., asset->{ _ref, _type, url } } } },
        _type == "collectionReference" => { collectionHandle, title, showBackground },
        _type == "productFeatures" => { heading, layout, products[]{ _key, productHandle, title } },
        _type == "instagram" => { url, caption },
      },
      body,
      seo
    }`,
    {},
    { next: { tags: ['page', 'page-home'] } }
  )
}

export async function getPage(slug: string): Promise<SanityPage | null> {
  return sanityClient.fetch(
    `*[_type == "page" && slug.current == $slug][0]{
      _id,
      _type,
      title,
      slug,
      hero,
      body,
      seo
    }`,
    { slug },
    { next: { tags: ['page', `page-${slug}`] } }
  )
}

// ---- Module Showcase ----

export async function getModuleShowcase(): Promise<ModuleShowcase | null> {
  return sanityClient.fetch(
    `*[_type == "moduleShowcase" && _id == "moduleShowcase"][0]{
      _id,
      callout{ text, ${LINK_ARRAY} },
      accordion{ groups[]{ _key, title, body } },
      imageFeature{ ${IMAGE_FEATURE_PROJECTION} },
      images{
        fullWidth, verticalAlign,
        imageFeatures[]{ ${IMAGE_FEATURE_PROJECTION} }
      },
      callToAction{
        layout, title, body, ${LINK_ARRAY},
        image{ ..., asset->{ _ref, _type, url } }
      },
      grid{ items[]{ _key, title, body, image{ ..., asset->{ _ref, _type, url } } } },
      collectionReference{ collectionHandle, title, showBackground },
      productFeatures{ heading, layout, products[]{ _key, productHandle, title } },
      instagram{ url, caption }
    }`,
    {},
    { next: { tags: ['moduleShowcase'] } }
  )
}

// ---- Blog Posts ----

export async function getPosts(limit = 12): Promise<SanityPost[]> {
  return sanityClient.fetch(
    `*[_type == "post"] | order(publishedAt desc) [0...$limit]{
      _id,
      _type,
      title,
      slug,
      excerpt,
      mainImage,
      publishedAt,
      author->{name, image},
      "categories": categories[]->title
    }`,
    { limit },
    { next: { tags: ['post'] } }
  )
}

export async function getPost(slug: string): Promise<SanityPost | null> {
  return sanityClient.fetch(
    `*[_type == "post" && slug.current == $slug][0]{
      _id,
      _type,
      title,
      slug,
      excerpt,
      mainImage,
      publishedAt,
      body,
      author->{name, image},
      "categories": categories[]->title
    }`,
    { slug },
    { next: { tags: ['post', `post-${slug}`] } }
  )
}
