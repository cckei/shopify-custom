import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { IconPhoto, IconPlus } from '@tabler/icons-react'
import { getProduct, getProducts } from '@/lib/shopify/queries'
import VariantPicker from '@/components/products/VariantPicker'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{ handle: string }>
}

export async function generateStaticParams() {
  const { products } = await getProducts(100).catch(() => ({ products: [] }))
  return products.map((p) => ({ handle: p.handle }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params
  const product = await getProduct(handle).catch(() => null)
  if (!product) return {}
  return {
    title: product.seo.title ?? product.title,
    description: product.seo.description ?? product.description.slice(0, 160),
    openGraph: { images: [{ url: product.images.edges[0]?.node.url ?? '' }] },
  }
}

export default async function ProductPage({ params }: Props) {
  const { handle } = await params
  const product = await getProduct(handle).catch(() => null)
  if (!product) notFound()

  const images = product.images.edges.map((e) => e.node)

  return (
    <main className="pt-32 pb-24">
      {/* ── Product Hero ── */}
      <section className="max-w-screen-2xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-16">

        {/* Gallery */}
        <div className="lg:col-span-7 grid grid-cols-2 gap-4">
          {/* Main image */}
          <div className="col-span-2 aspect-[4/5] overflow-hidden bg-surface-container-low rounded-lg relative group cursor-zoom-in">
            {images[0] ? (
              <Image
                src={images[0].url}
                alt={images[0].altText ?? product.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(min-width: 1024px) 58vw, 100vw"
                priority
              />
            ) : (
              <div className="flex h-full items-center justify-center text-on-surface-variant/20">
                <IconPhoto size={48} stroke={1} />
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {images.slice(1, 3).map((img, i) => (
            <div key={i} className="aspect-square overflow-hidden bg-surface-container-low rounded-lg">
              <Image
                src={img.url}
                alt={img.altText ?? `${product.title} ${i + 2}`}
                width={600}
                height={600}
                className="w-full h-full object-cover"
                sizes="30vw"
              />
            </div>
          ))}
        </div>

        {/* Info — sticky */}
        <div className="lg:col-span-5 lg:sticky lg:top-32 h-fit space-y-10">
          <div className="space-y-4">
            {product.vendor && (
              <span className="font-label text-xs tracking-widest text-on-surface-variant/70 uppercase">
                {product.vendor}
              </span>
            )}
            <h1 className="font-headline text-5xl md:text-6xl tracking-tight leading-none text-primary">
              {product.title}
            </h1>
            {product.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 bg-surface-container-highest font-label text-[10px] font-bold tracking-widest uppercase rounded text-on-surface-variant"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Variant picker + add to cart */}
          <VariantPicker product={product} />

          {/* Description */}
          {product.descriptionHtml && (
            <div className="border-t border-outline-variant/15 pt-8 space-y-4">
              <div className="flex justify-between items-center cursor-pointer">
                <span className="font-label text-sm font-bold tracking-widest uppercase">Description</span>
                <IconPlus size={16} stroke={1.5} />
              </div>
              <div
                className="font-body text-base leading-relaxed text-on-surface-variant"
                dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
              />
            </div>
          )}
        </div>
      </section>

      {/* ── Back link ── */}
      <div className="max-w-screen-2xl mx-auto px-8 mt-24">
        <Link
          href="/products"
          className="font-label text-xs tracking-widest uppercase text-on-surface-variant hover:text-primary transition-colors border-b border-primary/20 pb-0.5"
        >
          ← Back to Products
        </Link>
      </div>
    </main>
  )
}
