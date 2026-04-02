import Image from 'next/image'
import Link from 'next/link'
import { getHomepage } from '@/lib/sanity/queries'
import { getProducts, getCollections } from '@/lib/shopify/queries'
import ProductCard from '@/components/products/ProductCard'
import SectionRenderer from '@/components/modules/SectionRenderer'
import { urlFor } from '@/lib/sanity/client'

export default async function HomePage() {
  const [homepage, { products }, collections] = await Promise.all([
    getHomepage().catch(() => null),
    getProducts(8).catch(() => ({ products: [], hasNextPage: false })),
    getCollections(3).catch(() => []),
  ]);


  const hero = homepage?.hero
  console.log(homepage);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
        {hero?.image ? (
          <div className="absolute inset-0 z-0">
            <Image
              src={urlFor(hero.image).width(1920).url()}
              alt={hero.image.alt ?? ''}
              fill
              className="object-cover object-center"
              priority
            />
            <div className="absolute inset-0 bg-primary/5" />
          </div>
        ) : (
          <div className="absolute inset-0 z-0 bg-surface-container-low" />
        )}

        <div className="relative z-10 max-w-screen-3xl mx-auto px-8 w-full">
          <div className="max-w-2xl">
            {/* <span className="font-label text-xs tracking-[0.2em] text-primary/60 mb-6 block uppercase">
              
            </span> */}
            <h1 className="font-headline text-6xl md:text-7xl leading-[1] text-primary tracking-tight mb-8">
              {hero?.heading ? (
                hero.heading
              ) : (
                <>The Art of <br /><i className="font-normal italic">Presence</i></>
              )}
            </h1>
            <p className="font-body text-xl text-on-surface-variant leading-relaxed mb-12 max-w-lg">
              {hero?.subheading ? (
                hero.subheading
              ) :(
                <>A curated dialogue between architectural form and natural fibers. Discover essentials designed for the intentional life.</>
              )}
            </p>
            <div className="flex items-center gap-8">
              <Link
                href={hero?.cta?.href ?? '/products'}
                className="px-10 py-5 bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-lg font-label text-sm tracking-widest hover:-translate-y-1 transition-transform duration-300 shadow-xl"
              >
                {hero?.cta?.label?.toUpperCase() ?? 'EXPLORE'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── CMS Sections ── */}
      {homepage?.sections && homepage.sections.length > 0 && (
        <div className="content-sections">
          {homepage.sections.map((section) => (
            <section key={section._key} className="content-section" data-type={section._type}>
              <SectionRenderer section={section} />
            </section>
          ))}
        </div>
      )}

      {/* ── Featured Products ── */}
      {products.length > 0 && (
        <section className="py-32 bg-surface-container-low">
          <div className="max-w-screen-2xl mx-auto px-8">
            <div className="flex justify-between items-center mb-16">
              <h2 className="font-headline text-4xl text-primary tracking-tight">Featured Products</h2>
              <Link
                href="/products"
                className="font-label text-sm text-primary border-b border-primary/20 pb-1 hover:border-primary transition-colors"
              >
                VIEW ALL
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Newsletter ── */}
      <section className="py-40 bg-surface-container-lowest">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <span className="font-label text-xs tracking-[0.3em] text-primary/40 mb-8 block uppercase">The Journal</span>
          <h2 className="font-headline text-5xl text-primary mb-8 tracking-tight">
            Stay connected to the <br /><i className="font-normal italic">Atelier</i>.
          </h2>
          <p className="font-body text-on-surface-variant text-lg mb-12 max-w-lg mx-auto leading-relaxed">
            Be the first to explore new collections, artist collaborations, and exclusive releases.
          </p>
          <form className="relative max-w-md mx-auto">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-transparent border-0 border-b border-primary/20 py-4 font-body text-primary focus:outline-none focus:border-primary placeholder:text-primary/30 transition-all"
            />
            <button
              type="submit"
              className="absolute right-0 top-1/2 -translate-y-1/2 font-label text-xs tracking-widest text-primary uppercase py-2 hover:opacity-60 transition-opacity"
            >
              Join
            </button>
          </form>
        </div>
      </section>
    </>
  )
}
