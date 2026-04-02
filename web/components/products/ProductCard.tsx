import Link from 'next/link'
import Image from 'next/image'
import { IconPhoto } from '@tabler/icons-react'
import type { Product } from '@/lib/shopify/types'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const image = product.images.edges[0]?.node
  const price = product.priceRange.minVariantPrice
  const compareAt = product.compareAtPriceRange?.minVariantPrice
  const onSale =
    compareAt &&
    parseFloat(compareAt.amount) > 0 &&
    parseFloat(compareAt.amount) > parseFloat(price.amount)

  return (
    <Link href={`/products/${product.handle}`} className="group relative flex flex-col space-y-6">
      {/* Image container */}
      <div className="relative aspect-[1/1] overflow-hidden bg-surface-container-low rounded-xl p-3">
        {image ? (
          <Image
            src={image.url}
            alt={image.altText ?? product.title}
            fill
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105 rounded"
            sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-on-surface-variant/20">
            <IconPhoto size={48} stroke={1} />
          </div>
        )}

        {/* Badges */}
        {!product.availableForSale && (
          <div className="absolute inset-0 flex items-center justify-center bg-primary/30 rounded-xl">
            <span className="bg-surface-container-lowest text-primary font-label text-xs tracking-widest uppercase px-4 py-2 rounded">
              Sold Out
            </span>
          </div>
        )}
        {onSale && product.availableForSale && (
          <div className="absolute top-6 left-6 bg-primary text-on-primary font-label text-[10px] tracking-[0.2em] uppercase px-3 py-1">
            Sale
          </div>
        )}

        {/* ADD TO BAG hover overlay */}
        {product.availableForSale && (
          <div className="absolute bottom-6 inset-x-6 py-4 bg-primary text-on-primary text-[10px] tracking-[0.2em] font-label text-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            VIEW PRODUCT
          </div>
        )}
      </div>

      {/* Info */}
      <div className="space-y-1">
        <div className="flex justify-between items-start">
          <h4 className="font-body text-md text-primary leading-snug group-hover:underline underline-offset-2">
            {product.title}
          </h4>
          <span className="font-label text-sm text-on-surface-variant ml-4 shrink-0">
            {formatMoney(price.amount, price.currencyCode)}
          </span>
        </div>
        {onSale && (
          <p className="font-label text-xs text-on-surface-variant line-through">
            {formatMoney(compareAt.amount, compareAt.currencyCode)}
          </p>
        )}
        {product.vendor && (
          <p className="font-body text-xs text-on-surface-variant/60 uppercase tracking-widest">
            {product.vendor}
          </p>
        )}
      </div>
    </Link>
  )
}

function formatMoney(amount: string, currencyCode: string) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: currencyCode }).format(parseFloat(amount))
}
