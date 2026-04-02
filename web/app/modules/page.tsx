import { IconPencil } from '@tabler/icons-react'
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
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Module Showcase',
  description: 'Visual reference for all available page modules.',
}

// ── Module registry ───────────────────────────────────────────────────────────

const ALL_MODULES = [
  { id: 'callout',             name: 'Callout',              description: 'Full-width pull-quote with optional CTA link. Keep text under 120 characters for best impact.' },
  { id: 'accordion',           name: 'Accordion',            description: 'One or more expandable groups, each with a title and rich-text body. Great for FAQs.' },
  { id: 'imageFeature',        name: 'Image Feature',        description: 'Image + heading in three variants: Simple, Caption overlay, or CTA overlay.' },
  { id: 'images',              name: 'Images',               description: 'One or two images side-by-side with optional full-width and vertical-alignment controls.' },
  { id: 'callToAction',        name: 'Call to Action',       description: 'Split layout (image left or right) with title, body text, and a link button.' },
  { id: 'grid',                name: 'Grid',                 description: 'Card grid — each item has a title, image, and optional rich-text body.' },
  { id: 'collectionReference', name: 'Collection Reference', description: 'Pulls live products from a Shopify collection handle via Storefront API.' },
  { id: 'productFeatures',     name: 'Product Features',     description: 'Showcases 1–4 Shopify products (by handle) in card or pill layout.' },
  { id: 'instagram',           name: 'Instagram',            description: 'Embeds a public Instagram post by URL.' },
]

export default async function ModulesPage() {
  const showcase = await getModuleShowcase().catch(() => null)

  return (
    <div className="pt-32 pb-24">
      {/* ── Page header ── */}
      <div className="max-w-screen-2xl mx-auto px-8 mb-20">
        <span className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-4 block">
          Design System
        </span>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <h1 className="font-headline text-5xl md:text-7xl text-primary tracking-tight leading-[1.1]">
            Module <span className="italic text-surface-tint">Showcase</span>
          </h1>
          <p className="font-body text-sm text-on-surface-variant max-w-xs leading-relaxed">
            Live preview of every page module. Edit sample content in{' '}
            <span className="font-bold text-on-surface">Sanity Studio → 🧩 Module Showcase</span>.
          </p>
        </div>

        {/* Module index pills */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-outline-variant/20">
          {ALL_MODULES.map((m) => (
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

      {/* ── Module sections ── */}
      <div className="space-y-32">

        {/* ① Callout */}
        <ModuleSection id="callout" name="Callout" description={ALL_MODULES[0].description}>
          <CalloutModule
            module={showcase?.callout ?? {
              _type: 'callout',
              text: 'Craftsmanship is not a skill — it is a commitment to detail that most people never notice, and that everyone feels.',
            }}
          />
        </ModuleSection>

        {/* ② Accordion */}
        <ModuleSection id="accordion" name="Accordion" description={ALL_MODULES[1].description}>
          <AccordionModule
            module={showcase?.accordion ?? {
              _type: 'accordion',
              groups: [
                {
                  _type: 'accordionGroup',
                  _key: 'g1',
                  title: 'What makes this collection different?',
                  body: [{
                    _type: 'block', _key: 'b1', style: 'normal', markDefs: [],
                    children: [{ _type: 'span', _key: 's1', marks: [], text: 'Each piece is hand-finished in our Lisbon atelier using heritage techniques passed down over four generations.' }],
                  }],
                },
                {
                  _type: 'accordionGroup',
                  _key: 'g2',
                  title: 'What is your returns policy?',
                  body: [{
                    _type: 'block', _key: 'b2', style: 'normal', markDefs: [],
                    children: [{ _type: 'span', _key: 's2', marks: [], text: 'We accept returns within 30 days of delivery for unworn, unwashed items in original packaging.' }],
                  }],
                },
              ],
            }}
          />
        </ModuleSection>

        {/* ③ Image Feature */}
        {showcase?.imageFeature?.image?.asset?._ref ? (
          <ModuleSection id="imageFeature" name="Image Feature" description={ALL_MODULES[2].description}>
            <ImageFeatureModule module={showcase.imageFeature} />
          </ModuleSection>
        ) : (
          <PendingSection id="imageFeature" name="Image Feature" description={ALL_MODULES[2].description} />
        )}

        {/* ④ Images */}
        {showcase?.images?.imageFeatures?.some((f) => f.image?.asset?._ref) ? (
          <ModuleSection id="images" name="Images" description={ALL_MODULES[3].description}>
            <ImagesModule module={showcase.images!} />
          </ModuleSection>
        ) : (
          <PendingSection id="images" name="Images" description={ALL_MODULES[3].description} />
        )}

        {/* ⑤ Call to Action */}
        {showcase?.callToAction?.image?.asset?._ref ? (
          <ModuleSection id="callToAction" name="Call to Action" description={ALL_MODULES[4].description}>
            <CallToActionModule module={showcase.callToAction!} />
          </ModuleSection>
        ) : (
          <PendingSection id="callToAction" name="Call to Action" description={ALL_MODULES[4].description} />
        )}

        {/* ⑥ Grid */}
        {showcase?.grid?.items && showcase.grid.items.length > 0 && showcase.grid.items[0]?.image?.asset?._ref ? (
          <ModuleSection id="grid" name="Grid" description={ALL_MODULES[5].description}>
            <GridModule module={showcase.grid} />
          </ModuleSection>
        ) : (
          <PendingSection id="grid" name="Grid" description={ALL_MODULES[5].description} />
        )}

        {/* ⑦ Collection Reference */}
        {showcase?.collectionReference?.collectionHandle ? (
          <ModuleSection id="collectionReference" name="Collection Reference" description={ALL_MODULES[6].description}>
            <CollectionReferenceModule module={showcase.collectionReference!} />
          </ModuleSection>
        ) : (
          <PendingSection id="collectionReference" name="Collection Reference" description={ALL_MODULES[6].description} />
        )}

        {/* ⑧ Product Features */}
        {showcase?.productFeatures?.products && showcase.productFeatures.products.length > 0 ? (
          <ModuleSection id="productFeatures" name="Product Features" description={ALL_MODULES[7].description}>
            <ProductFeaturesModule module={showcase.productFeatures!} />
          </ModuleSection>
        ) : (
          <PendingSection id="productFeatures" name="Product Features" description={ALL_MODULES[7].description} />
        )}

        {/* ⑨ Instagram */}
        {showcase?.instagram?.url ? (
          <ModuleSection id="instagram" name="Instagram" description={ALL_MODULES[8].description}>
            <InstagramModule module={showcase.instagram!} />
          </ModuleSection>
        ) : (
          <PendingSection id="instagram" name="Instagram" description={ALL_MODULES[8].description} />
        )}

      </div>

      {/* ── Footer note ── */}
      <div className="max-w-screen-2xl mx-auto px-8 mt-32 pt-16 border-t border-outline-variant/20">
        <p className="font-label text-xs uppercase tracking-widest text-on-surface-variant/60 mb-2">
          Adding modules to a page
        </p>
        <p className="font-body text-on-surface-variant leading-relaxed max-w-2xl">
          Open any <span className="font-bold text-on-surface">Page</span> document in Sanity Studio
          and add items to the <span className="font-bold text-on-surface">Page Sections</span>{' '}
          array. All nine module types are available as section options.
        </p>
      </div>
    </div>
  )
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function ModuleSection({
  id, name, description, children,
}: {
  id: string
  name: string
  description: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="max-w-screen-2xl mx-auto px-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant/20 pb-6">
        <div>
          <span className="font-label text-[10px] tracking-widest uppercase text-surface-tint block mb-1">Module</span>
          <h2 className="font-headline text-3xl text-primary">{name}</h2>
        </div>
        <p className="font-body text-sm text-on-surface-variant max-w-md leading-relaxed">{description}</p>
      </div>
      <div className="max-w-screen-2xl mx-auto px-8">{children}</div>
    </section>
  )
}

function PendingSection({ id, name, description }: { id: string; name: string; description: string }) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="max-w-screen-2xl mx-auto px-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant/20 pb-6">
        <div>
          <span className="font-label text-[10px] tracking-widest uppercase text-surface-tint block mb-1">Module</span>
          <h2 className="font-headline text-3xl text-primary">{name}</h2>
        </div>
        <p className="font-body text-sm text-on-surface-variant max-w-md leading-relaxed">{description}</p>
      </div>
      <div className="max-w-screen-2xl mx-auto px-8">
        <div className="border border-dashed border-outline-variant/30 rounded-xl p-10 flex items-center gap-4 text-on-surface-variant/40">
          <IconPencil size={24} stroke={1.5} />
          <span className="font-label text-xs tracking-widest uppercase">
            Fill in the <strong className="text-on-surface-variant/60">{name}</strong> field in{' '}
            <strong className="text-on-surface-variant/60">Sanity Studio → 🧩 Module Showcase</strong> to preview this module
          </span>
        </div>
      </div>
    </section>
  )
}
