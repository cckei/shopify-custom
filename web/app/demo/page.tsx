/**
 * /demo — Visual demonstration of every page module.
 * Uses Sanity CMS content from the Module Showcase document when available,
 * falling back to placeholder images and sample copy for unfilled fields.
 */

import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getModuleShowcase } from '@/lib/sanity/queries'
import CalloutModule from '@/components/modules/CalloutModule'
import AccordionModule from '@/components/modules/AccordionModule'
import ImageFeatureModule from '@/components/modules/ImageFeatureModule'
import ImagesModule from '@/components/modules/ImagesModule'
import CallToActionModule from '@/components/modules/CallToActionModule'
import GridModule from '@/components/modules/GridModule'
import CollectionReferenceModule from '@/components/modules/CollectionReferenceModule'
import ProductFeaturesModule from '@/components/modules/ProductFeaturesModule'
import InstagramModule from '@/components/modules/InstagramModule'

export const metadata: Metadata = {
  title: 'Demo — All Modules',
  description: 'Visual demonstration of every page module powered by Sanity CMS.',
}

// ── Picsum fallback helpers ───────────────────────────────────────────────────

function pic(seed: string, w: number, h: number) {
  return `https://picsum.photos/seed/${seed}/${w}/${h}`
}

function hasImage(obj: { image?: { asset?: { url?: string } } } | null | undefined) {
  return !!obj?.image?.asset?.url
}

// ── Module index ──────────────────────────────────────────────────────────────

const MODULES = [
  { id: 'callout',             name: '① Callout' },
  { id: 'accordion',           name: '② Accordion' },
  { id: 'imageFeature',        name: '③ Image Feature' },
  { id: 'images',              name: '④ Images' },
  { id: 'callToAction',        name: '⑤ Call to Action' },
  { id: 'grid',                name: '⑥ Grid' },
  { id: 'collectionReference', name: '⑦ Collection Reference' },
  { id: 'productFeatures',     name: '⑧ Product Features' },
  { id: 'instagram',           name: '⑨ Instagram' },
]

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function DemoPage() {
  const showcase = await getModuleShowcase().catch(() => null)

  console.log('showcase', showcase);

  // Determine which modules have real Sanity content
  const hasSanityCallout      = !!showcase?.callout?.text
  const hasSanityAccordion    = (showcase?.accordion?.groups?.length ?? 0) > 0
  const hasSanityImageFeature = hasImage(showcase?.imageFeature)
  const hasSanityImages       = showcase?.images?.imageFeatures?.some((f) => hasImage(f)) ?? false
  const hasSanityCTA          = hasImage(showcase?.callToAction)
  const hasSanityGrid         = (showcase?.grid?.items?.length ?? 0) > 0 && hasImage(showcase?.grid?.items?.[0])
  const hasSanityCollection   = !!showcase?.collectionReference?.collectionHandle
  const hasSanityProducts     = (showcase?.productFeatures?.products?.length ?? 0) > 0
  const hasSanityInstagram    = !!showcase?.instagram?.url

  return (
    <div className="pt-32 pb-24">

      {/* ── Header ── */}
      <div className="max-w-screen-2xl mx-auto px-8 mb-20">
        <span className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-4 block">
          Design System
        </span>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <h1 className="font-headline text-5xl md:text-7xl text-primary tracking-tight leading-[1.1]">
            All Modules <span className="italic text-surface-tint">Demo</span>
          </h1>
          <p className="font-body text-sm text-on-surface-variant max-w-xs leading-relaxed">
            Live preview powered by{' '}
            <span className="font-bold text-on-surface">Sanity → Module Showcase</span>.
            Modules without CMS content fall back to placeholder data.
          </p>
        </div>
        <div className="flex flex-wrap gap-2 pt-4 border-t border-outline-variant/20">
          {MODULES.map((m) => (
            <a
              key={m.id}
              href={`#${m.id}`}
              className="font-label text-[10px] tracking-widest uppercase px-4 py-2 border border-outline-variant/30 rounded-full hover:border-primary hover:text-primary transition-colors"
            >
              {m.name}
            </a>
          ))}
        </div>
      </div>

      <div className="space-y-32">

        {/* ── ① Callout ── */}
        <Section id="callout" name="Callout" description="Full-width pull-quote with optional CTA link." live={hasSanityCallout}>
          <CalloutModule
            module={hasSanityCallout ? showcase!.callout! : {
              _type: 'callout',
              text: 'Craftsmanship is not a skill — it is a commitment to detail that most people never notice, and that everyone feels.',
              link: [{ _type: 'linkInternal', href: '/collections', label: 'Explore the Collection' }],
            }}
          />
        </Section>

        {/* ── ② Accordion ── */}
        <Section id="accordion" name="Accordion" description="Expandable groups with title and rich-text body." live={hasSanityAccordion}>
          <AccordionModule
            module={hasSanityAccordion ? { _type: 'accordion' as const, groups: showcase!.accordion!.groups } : {
              _type: 'accordion',
              groups: [
                { _type: 'accordionGroup', _key: 'a1', title: 'What makes this collection different?', body: [{ _type: 'block', _key: 'b1', style: 'normal', markDefs: [], children: [{ _type: 'span', _key: 's1', marks: [], text: 'Each piece is hand-finished in our Lisbon atelier using heritage techniques passed down over four generations.' }] }] },
                { _type: 'accordionGroup', _key: 'a2', title: 'What is your returns policy?', body: [{ _type: 'block', _key: 'b2', style: 'normal', markDefs: [], children: [{ _type: 'span', _key: 's2', marks: [], text: 'We accept returns within 30 days of delivery for unworn, unwashed items in original packaging.' }] }] },
                { _type: 'accordionGroup', _key: 'a3', title: 'Do you ship internationally?', body: [{ _type: 'block', _key: 'b3', style: 'normal', markDefs: [], children: [{ _type: 'span', _key: 's3', marks: [], text: 'Yes — we ship to over 40 countries. Standard international delivery takes 5–10 business days.' }] }] },
              ],
            }}
          />
        </Section>

        {/* ── ③ Image Feature ── */}
        <Section id="imageFeature" name="Image Feature" description="Image + heading in three variants: Simple, Caption, Call-to-action." live={hasSanityImageFeature}>
          {hasSanityImageFeature ? (
            <ImageFeatureModule module={showcase!.imageFeature!} />
          ) : (
            <div className="space-y-20">
              <div>
                <VariantLabel>Simple</VariantLabel>
                <DemoImageFeature heading="The making of a garment" imageSrc={pic('atelier1', 800, 1000)} body="From first sketch to final stitch, every garment passes through sixteen pairs of hands. No shortcuts, no compromises — only the quiet confidence of work done properly." />
              </div>
              <div>
                <VariantLabel>Caption overlay</VariantLabel>
                <DemoImageFeature heading="Materials matter" imageSrc={pic('fabric2', 800, 1000)} body="We select every material by hand, guided by touch before anything else." caption="Deadstock linen sourced from a 100-year-old mill in northern Portugal." variant="caption" />
              </div>
              <div>
                <VariantLabel>Call-to-action overlay</VariantLabel>
                <DemoImageFeature heading="Summer Essentials" imageSrc={pic('summer3', 800, 1000)} body="Lightweight fabrics, enduring silhouettes. The pieces you reach for every day." ctaTitle="Shop the Collection" ctaHref="/collections" variant="callToAction" />
              </div>
            </div>
          )}
        </Section>

        {/* ── ④ Images ── */}
        <Section id="images" name="Images" description="One or two images side-by-side with full-width and alignment options." live={hasSanityImages}>
          {hasSanityImages ? (
            <ImagesModule module={showcase!.images!} />
          ) : (
            <div className="space-y-20">
              <div>
                <VariantLabel>Two images, top-aligned</VariantLabel>
                <DemoImages images={[{ src: pic('look1', 700, 900), heading: 'The Linen Shirt' }, { src: pic('look2', 700, 900), heading: 'The Canvas Trousers', caption: 'Washed canvas, mid-rise.' }]} />
              </div>
              <div>
                <VariantLabel>Single image, full width</VariantLabel>
                <DemoImages images={[{ src: pic('wide1', 1200, 675), heading: 'Campaign — SS25' }]} fullWidth />
              </div>
            </div>
          )}
        </Section>

        {/* ── ⑤ Call to Action ── */}
        <Section id="callToAction" name="Call to Action" description="Split layout with image and copy. Switchable left/right orientation." live={hasSanityCTA}>
          {hasSanityCTA ? (
            <CallToActionModule module={showcase!.callToAction!} />
          ) : (
            <div className="space-y-20">
              <div>
                <VariantLabel>Image left</VariantLabel>
                <DemoCallToAction title="Discover the Atelier Process" body="Thirty days in the making. One garment, sixteen artisans, zero shortcuts. Step inside the studio that defines our craft." href="/blog" label="Read the Story" imageSrc={pic('process1', 800, 1000)} layout="left" />
              </div>
              <div>
                <VariantLabel>Image right</VariantLabel>
                <DemoCallToAction title="Made to Last a Lifetime" body="Every seam is double-stitched. Every button is hand-sewn. Our lifetime repair guarantee ensures your garment stays with you." href="/collections" label="Shop Now" imageSrc={pic('lasting2', 800, 1000)} layout="right" />
              </div>
            </div>
          )}
        </Section>

        {/* ── ⑥ Grid ── */}
        <Section id="grid" name="Grid" description="Card grid — each item has a title, square image, and optional body." live={hasSanityGrid}>
          {hasSanityGrid ? (
            <GridModule module={showcase!.grid!} />
          ) : (
            <DemoGrid items={[
              { title: 'Natural Linen', body: 'Stonewashed Belgian linen for a lived-in softness from day one.', seed: 'material1' },
              { title: 'Merino Wool', body: 'Temperature-regulating and naturally odour-resistant.', seed: 'material2' },
              { title: 'Deadstock Cotton', body: 'Rescued surplus fabric given a second life in limited-run pieces.', seed: 'material3' },
            ]} />
          )}
        </Section>

        {/* ── ⑦ Collection Reference ── */}
        <Section id="collectionReference" name="Collection Reference" description="Live Shopify collection pulled by handle via Storefront API." live={hasSanityCollection}>
          {hasSanityCollection ? (
            <CollectionReferenceModule module={showcase!.collectionReference!} />
          ) : (
            <DemoCollectionReference title="Summer Essentials" description="A curated edit of breathable, effortless pieces for the warmer months." handle="summer-essentials" />
          )}
        </Section>

        {/* ── ⑧ Product Features ── */}
        <Section id="productFeatures" name="Product Features" description="1–4 Shopify products by handle. Card and pill layout variants." live={hasSanityProducts}>
          {hasSanityProducts ? (
            <ProductFeaturesModule module={showcase!.productFeatures!} />
          ) : (
            <div className="space-y-20">
              <div>
                <VariantLabel>Card layout</VariantLabel>
                <DemoProductFeatures layout="card" heading="New Arrivals" />
              </div>
              <div>
                <VariantLabel>Pill layout</VariantLabel>
                <DemoProductFeatures layout="pill" />
              </div>
            </div>
          )}
        </Section>

        {/* ── ⑨ Instagram ── */}
        {/* <Section id="instagram" name="Instagram" description="Embeds a public Instagram post by URL." live={hasSanityInstagram}>
          <InstagramModule
            module={hasSanityInstagram ? showcase!.instagram! : {
              _type: 'instagram',
              url: 'https://www.instagram.com/p/C0000000000/',
              caption: 'Behind the scenes at the Lisbon atelier. #slowfashion #handmade',
            }}
          />
        </Section> */}

      </div>

      {/* ── Footer note ── */}
      <div className="max-w-screen-2xl mx-auto px-8 mt-32 pt-16 border-t border-outline-variant/20 flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-1">
          <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant/60 mb-2">
            Editing module content
          </p>
          <p className="font-body text-sm text-on-surface-variant leading-relaxed">
            Open{' '}
            <span className="font-bold text-on-surface">Sanity Studio → 🧩 Module Showcase</span>{' '}
            and fill in any module field. Publish the document and this page will reflect your content.
            Modules still showing placeholder data have not been filled in yet.
          </p>
        </div>
        <div className="shrink-0 flex gap-6">
          <Link href="/modules" className="font-label text-xs tracking-widest uppercase border-b border-primary/30 pb-0.5 hover:border-primary transition-colors">
            /modules →
          </Link>
        </div>
      </div>

    </div>
  )
}

// ── Layout helpers ────────────────────────────────────────────────────────────

function Section({
  id, name, description, live, children,
}: {
  id: string; name: string; description: string; live: boolean; children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="bg-[#111] text-white max-w-screen-2xl mx-auto px-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant/20 py-6">
        <div className="flex items-center gap-3">
          <div>
            <span className="font-label text-[10px] tracking-widest uppercase text-surface-tint block mb-1">Module</span>
            <h2 className="font-headline text-3xl">{name}</h2>
          </div>
          {/* Live badge */}
          <span
            title={live ? 'Using Sanity CMS content' : 'Using placeholder data'}
            className={`mt-4 shrink-0 font-label text-[9px] tracking-widest uppercase px-2 py-0.5 rounded-full border ${
              live
                ? 'border-emerald-400/50 text-emerald-600 bg-emerald-50'
                : 'border-outline-variant/30 text-on-surface-variant/40'
            }`}
          >
            {live ? 'live' : 'placeholder'}
          </span>
        </div>
        <p className="font-body text-sm  max-w-md leading-relaxed">{description}</p>
      </div>
      <div className="max-w-screen-2xl mx-auto px-8">{children}</div>
    </section>
  )
}

function VariantLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant/50 mb-6">
      {children}
    </p>
  )
}

// ── Fallback renderers (plain URLs, no Sanity) ────────────────────────────────

function DemoImageFeature({ heading, imageSrc, body, caption, variant = 'simple', ctaTitle, ctaHref }: {
  heading: string; imageSrc: string; body?: string; caption?: string
  variant?: 'simple' | 'caption' | 'callToAction'; ctaTitle?: string; ctaHref?: string
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface-container-low">
        <Image src={imageSrc} alt={heading} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
        {variant === 'caption' && caption && (
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-primary/80 to-transparent p-6">
            <p className="font-body text-sm text-white leading-relaxed">{caption}</p>
          </div>
        )}
        {variant === 'callToAction' && ctaTitle && (
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-primary/90 to-transparent p-8">
            <p className="font-headline text-xl text-white mb-3">{ctaTitle}</p>
            {ctaHref && (
              <Link href={ctaHref} className="font-label text-xs tracking-widest uppercase border border-white/50 px-5 py-2 text-white hover:bg-white hover:text-primary transition-colors">Shop now</Link>
            )}
          </div>
        )}
      </div>
      <div className="space-y-6">
        <h3 className="font-headline text-4xl md:text-5xl text-primary leading-tight">{heading}</h3>
        {body && <p className="font-body text-base text-on-surface-variant leading-relaxed">{body}</p>}
      </div>
    </div>
  )
}

function DemoImages({ images, fullWidth = false }: { images: { src: string; heading: string; caption?: string }[]; fullWidth?: boolean }) {
  if (fullWidth && images.length === 1) {
    return (
      <div className="space-y-3">
        <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-surface-container-low">
          <Image src={images[0].src} alt={images[0].heading} fill className="object-cover" sizes="100vw" />
        </div>
        <p className="font-headline text-lg text-primary">{images[0].heading}</p>
      </div>
    )
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {images.map((img, i) => (
        <div key={i} className="space-y-3">
          <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-surface-container-low">
            <Image src={img.src} alt={img.heading} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
            {img.caption && (
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-primary/80 to-transparent p-5">
                <p className="font-body text-sm text-white">{img.caption}</p>
              </div>
            )}
          </div>
          <p className="font-headline text-lg text-primary">{img.heading}</p>
        </div>
      ))}
    </div>
  )
}

function DemoCallToAction({ title, body, href, label, imageSrc, layout }: {
  title: string; body: string; href: string; label: string; imageSrc: string; layout: 'left' | 'right'
}) {
  const imageEl = (
    <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface-container-low">
      <Image src={imageSrc} alt={title} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
    </div>
  )
  const copyEl = (
    <div className="flex flex-col justify-center space-y-8">
      <h3 className="font-headline text-4xl md:text-5xl text-primary leading-tight">{title}</h3>
      <p className="font-body text-lg text-on-surface-variant leading-relaxed">{body}</p>
      <div>
        <Link href={href} className="inline-block font-label text-xs tracking-widest uppercase px-8 py-4 bg-gradient-to-r from-primary to-primary-container text-white hover:opacity-90 transition-opacity">{label}</Link>
      </div>
    </div>
  )
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      {layout === 'right' ? <>{copyEl}{imageEl}</> : <>{imageEl}{copyEl}</>}
    </div>
  )
}

function DemoGrid({ items }: { items: { title: string; body: string; seed: string }[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
      {items.map((item, i) => (
        <div key={i} className="space-y-5">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-surface-container-low">
            <Image src={pic(item.seed, 600, 600)} alt={item.title} fill className="object-cover" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
          </div>
          <div className="space-y-2">
            <h3 className="font-headline text-xl text-primary">{item.title}</h3>
            <p className="font-body text-sm text-on-surface-variant leading-relaxed">{item.body}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

function DemoCollectionReference({ title, description, handle }: { title: string; description: string; handle: string }) {
  const mockProducts = [
    { seed: 'prod1', name: 'The Linen Shirt', price: '$195' },
    { seed: 'prod2', name: 'The Canvas Trousers', price: '$245' },
    { seed: 'prod3', name: 'The Merino Pullover', price: '$320' },
    { seed: 'prod4', name: 'The Cotton Jacket', price: '$485' },
  ]
  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant/60 block mb-2">Collection</span>
          <h3 className="font-headline text-4xl md:text-5xl text-primary leading-tight">{title}</h3>
          <p className="font-body text-on-surface-variant mt-3 max-w-xl leading-relaxed">{description}</p>
        </div>
        <Link href={`/collections/${handle}`} className="font-label text-xs tracking-widest uppercase border-b border-primary/30 pb-0.5 hover:border-primary transition-colors shrink-0">View all →</Link>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
        {mockProducts.map((p, i) => (
          <div key={i} className="group flex flex-col space-y-4">
            <div className="aspect-[3/4] overflow-hidden bg-surface-container-low rounded-xl relative">
              <Image src={pic(p.seed, 400, 533)} alt={p.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 25vw, 50vw" />
            </div>
            <div className="space-y-1">
              <h4 className="font-headline text-base text-on-surface line-clamp-2">{p.name}</h4>
              <p className="font-label text-xs tracking-widest uppercase text-on-surface-variant">{p.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function DemoProductFeatures({ layout = 'card', heading }: { layout?: 'card' | 'pill'; heading?: string }) {
  const mockProducts = [
    { seed: 'feat1', name: 'The Linen Shirt', price: '$195', handle: 'linen-shirt' },
    { seed: 'feat2', name: 'The Canvas Trousers', price: '$245', handle: 'canvas-trousers' },
    { seed: 'feat3', name: 'The Merino Pullover', price: '$320', handle: 'merino-pullover' },
    { seed: 'feat4', name: 'The Cotton Jacket', price: '$485', handle: 'cotton-jacket' },
  ]
  return (
    <div className="space-y-10">
      {heading && <h3 className="font-headline text-4xl md:text-5xl text-primary">{heading}</h3>}
      {layout === 'card' ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {mockProducts.map((p, i) => (
            <Link key={i} href={`/products/${p.handle}`} className="group flex flex-col space-y-4">
              <div className="aspect-[3/4] overflow-hidden bg-surface-container-low rounded-xl relative">
                <Image src={pic(p.seed, 400, 533)} alt={p.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 25vw, 50vw" />
              </div>
              <div className="space-y-1">
                <h4 className="font-headline text-base text-on-surface group-hover:underline underline-offset-2 line-clamp-2">{p.name}</h4>
                <p className="font-label text-xs tracking-widest uppercase text-on-surface-variant">{p.price}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex flex-wrap gap-3">
          {mockProducts.map((p, i) => (
            <Link key={i} href={`/products/${p.handle}`} className="flex items-center gap-3 px-5 py-3 border border-outline-variant/30 rounded-full hover:border-primary hover:text-primary transition-colors group">
              <span className="font-body text-sm text-on-surface group-hover:text-primary">{p.name}</span>
              <span className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant">{p.price}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
