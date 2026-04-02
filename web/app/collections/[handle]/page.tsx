import { notFound } from 'next/navigation'
import { getCollection } from '@/lib/shopify/queries'
import ProductGrid from '@/components/products/ProductGrid'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{ handle: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params
  const collection = await getCollection(handle).catch(() => null)
  if (!collection) return {}
  return { title: collection.title, description: collection.description }
}

export default async function CollectionPage({ params }: Props) {
  const { handle } = await params
  const collection = await getCollection(handle, 48).catch(() => null)
  if (!collection) notFound()

  const products = collection.products.edges.map((e) => e.node)

  return (
    <div className="pt-32 min-h-screen max-w-screen-2xl mx-auto px-8 pb-24">
      <header className="mb-20">
        <span className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-4 block">
          Collection
        </span>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h1 className="font-headline text-5xl md:text-7xl text-primary tracking-tight leading-[1.1]">
            {collection.title}
          </h1>
          <p className="font-body text-on-surface-variant">{products.length} pieces</p>
        </div>
        {collection.description && (
          <p className="font-body text-lg text-on-surface-variant mt-6 max-w-2xl leading-relaxed">
            {collection.description}
          </p>
        )}
      </header>
      <ProductGrid products={products} />
    </div>
  )
}
