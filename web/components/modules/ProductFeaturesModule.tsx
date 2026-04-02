import Link from 'next/link'
import Image from 'next/image'
import { IconPhoto } from '@tabler/icons-react'
import { getProduct } from '@/lib/shopify/queries'
import type { ProductFeaturesModule as ProductFeaturesModuleType } from '@/lib/sanity/types'

interface Props {
  module: Omit<ProductFeaturesModuleType, '_key'>
}

// Fetch all products in parallel
async function fetchProducts(entries: ProductFeaturesModuleType['products']) {
  return Promise.all(
    entries.map(async (entry) => {
      const product = await getProduct(entry.productHandle).catch(() => null)
      return { entry, product }
    })
  )
}

export default async function ProductFeaturesModule({ module }: Props) {
  const results = await fetchProducts(module.products ?? [])
  const layout = module.layout ?? 'card'

  return (
    <div className="space-y-10">
      {module.heading && (
        <h2 className="font-headline text-4xl md:text-5xl text-primary">{module.heading}</h2>
      )}

      {layout === 'card' ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {results.map(({ entry, product }) => {
            const title = product?.title ?? entry.title ?? entry.productHandle
            const image = product?.images.edges[0]?.node
            const price = product?.priceRange.minVariantPrice

            return (
              <Link
                key={entry._key ?? entry.productHandle}
                href={`/products/${entry.productHandle}`}
                className="group flex flex-col space-y-4"
              >
                <div className="aspect-[3/4] overflow-hidden bg-surface-container-low rounded-xl relative">
                  {image ? (
                    <Image
                      src={image.url}
                      alt={image.altText ?? title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(min-width: 1024px) 25vw, 50vw"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-on-surface-variant/20">
                      <IconPhoto size={48} stroke={1} />
                    </div>
                  )}
                </div>
                <div className="space-y-1">
                  <h3 className="font-headline text-base text-on-surface group-hover:underline underline-offset-2 line-clamp-2">
                    {title}
                  </h3>
                  {price && (
                    <p className="font-label text-xs tracking-widest uppercase text-on-surface-variant">
                      {new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: price.currencyCode,
                      }).format(parseFloat(price.amount))}
                    </p>
                  )}
                </div>
              </Link>
            )
          })}
        </div>
      ) : (
        // Pill layout
        <div className="flex flex-wrap gap-3">
          {results.map(({ entry, product }) => {
            const title = product?.title ?? entry.title ?? entry.productHandle
            const price = product?.priceRange.minVariantPrice

            return (
              <Link
                key={entry._key ?? entry.productHandle}
                href={`/products/${entry.productHandle}`}
                className="flex items-center gap-3 px-5 py-3 border border-outline-variant/30 rounded-full hover:border-primary hover:text-primary transition-colors group"
              >
                <span className="font-body text-sm text-on-surface group-hover:text-primary">
                  {title}
                </span>
                {price && (
                  <span className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant">
                    {new Intl.NumberFormat('en-US', {
                      style: 'currency',
                      currency: price.currencyCode,
                    }).format(parseFloat(price.amount))}
                  </span>
                )}
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
