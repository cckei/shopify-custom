import { getProducts } from '@/lib/shopify/queries'
import ProductGrid from '@/components/products/ProductGrid'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'All Products',
  description: 'Browse our full catalog of products.',
}

export default async function ProductsPage() {
  const { products } = await getProducts(48).catch(() => ({ products: [], hasNextPage: false }))

  return (
    <div className="pt-32 min-h-screen max-w-screen-2xl mx-auto px-8 pb-24">
      {/* Editorial header */}
      <header className="mb-20">
        <span className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-4 block">
          The Collection
        </span>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h1 className="font-headline text-5xl md:text-7xl text-primary tracking-tight leading-[1.1]">
            All <span className="italic text-surface-tint">Products</span>
          </h1>
          <p className="font-body text-on-surface-variant">{products.length} pieces</p>
        </div>
      </header>

      <ProductGrid products={products} emptyMessage="No products available yet." />

      {products.length > 0 && (
        <div className="mt-24 flex flex-col items-center gap-6">
          <div className="w-64 h-px bg-surface-container-highest relative">
            <div className="absolute inset-y-0 left-0 w-full bg-primary" />
          </div>
        </div>
      )}
    </div>
  )
}
