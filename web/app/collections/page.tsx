import Link from 'next/link'
import Image from 'next/image'
import { getCollections } from '@/lib/shopify/queries'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Collections',
  description: 'Browse our curated product collections.',
}

export default async function CollectionsPage() {
  const collections = await getCollections(20).catch(() => [])

  return (
    <div className="pt-32 min-h-screen max-w-screen-2xl mx-auto px-8 pb-24">
      {/* Editorial header */}
      <header className="mb-20">
        <span className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-4 block">
          Spring Summer 2024
        </span>
        <h1 className="font-headline text-5xl md:text-7xl text-primary tracking-tight leading-[1.1]">
          The Essential <br />
          <span className="italic text-surface-tint">Collections</span>
        </h1>
      </header>

      {collections.length === 0 ? (
        <p className="font-body text-on-surface-variant">No collections available.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Large first */}
          {collections[0] && (
            <Link
              href={`/collections/${collections[0].handle}`}
              className="md:col-span-7 relative group overflow-hidden rounded-xl bg-surface-container-low block aspect-[4/3] md:aspect-auto md:h-[520px]"
            >
              {collections[0].image ? (
                <Image
                  src={collections[0].image.url}
                  alt={collections[0].image.altText ?? collections[0].title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(min-width: 768px) 58vw, 100vw"
                />
              ) : (
                <div className="w-full h-full bg-surface-container" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent" />
              <div className="absolute bottom-10 left-10 text-white">
                <h2 className="font-headline text-3xl mb-2">{collections[0].title}</h2>
                {collections[0].description && (
                  <p className="font-body text-sm opacity-90 mb-4">{collections[0].description}</p>
                )}
                <span className="font-label text-xs tracking-widest border border-white/30 px-6 py-3 hover:bg-white hover:text-primary transition-colors">
                  SHOP THE SERIES
                </span>
              </div>
            </Link>
          )}

          {/* Right stack */}
          <div className="md:col-span-5 grid grid-rows-2 gap-8">
            {collections.slice(1, 3).map((col) => (
              <Link
                key={col.id}
                href={`/collections/${col.handle}`}
                className="relative group overflow-hidden rounded-xl bg-surface-container-low block min-h-[240px]"
              >
                {col.image ? (
                  <Image
                    src={col.image.url}
                    alt={col.image.altText ?? col.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="42vw"
                  />
                ) : (
                  <div className="w-full h-full bg-surface-container" />
                )}
                <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h3 className="font-headline text-2xl text-white mb-1">{col.title}</h3>
                  {col.description && (
                    <p className="font-body text-xs text-white/80 tracking-widest uppercase">{col.description}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>

          {/* Remaining grid */}
          {collections.length > 3 && (
            <div className="md:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
              {collections.slice(3).map((col) => (
                <Link
                  key={col.id}
                  href={`/collections/${col.handle}`}
                  className="relative group overflow-hidden rounded-xl bg-surface-container-low block aspect-[4/3]"
                >
                  {col.image ? (
                    <Image
                      src={col.image.url}
                      alt={col.image.altText ?? col.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="33vw"
                    />
                  ) : (
                    <div className="w-full h-full bg-surface-container" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <h3 className="font-headline text-xl">{col.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
