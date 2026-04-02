import Image from 'next/image'
import Link from 'next/link'
import { getCollection } from '@/lib/shopify/queries'
import ProductCard from '@/components/products/ProductCard'
import type { CollectionReferenceModule as CollectionReferenceModuleType } from '@/lib/sanity/types'

interface Props {
  module: Omit<CollectionReferenceModuleType, '_key'>
}

export default async function CollectionReferenceModule({ module }: Props) {
  const collection = await getCollection(module.collectionHandle, 8).catch(() => null)

  const displayTitle = module.title ?? collection?.title ?? module.collectionHandle
  const products = collection?.products.edges.map((e) => e.node) ?? []

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant/60 block mb-2">
            Collection
          </span>
          <h2 className="font-headline text-4xl md:text-5xl text-primary leading-tight">
            {displayTitle}
          </h2>
          {collection?.description && (
            <p className="font-body text-on-surface-variant mt-3 max-w-xl leading-relaxed">
              {collection.description}
            </p>
          )}
        </div>
        <Link
          href={`/collections/${module.collectionHandle}`}
          className="font-label text-xs tracking-widest uppercase border-b border-primary/30 pb-0.5 hover:border-primary transition-colors shrink-0"
        >
          View all →
        </Link>
      </div>

      {/* Background image banner (optional) */}
      {module.showBackground && collection?.image && (
        <div className="relative aspect-[21/9] overflow-hidden rounded-xl">
          <Image
            src={collection.image.url}
            alt={collection.image.altText ?? displayTitle}
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
        </div>
      )}

      {/* Products */}
      {products.length > 0 ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <p className="font-body text-on-surface-variant/60 text-sm">
          No products found for &ldquo;{module.collectionHandle}&rdquo;.
        </p>
      )}
    </div>
  )
}
