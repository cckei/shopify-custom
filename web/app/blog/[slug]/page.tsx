import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { getPost, getPosts } from '@/lib/sanity/queries'
import { urlFor } from '@/lib/sanity/client'
import PortableText from '@/components/sanity/PortableTextComponents'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const posts = await getPosts(100).catch(() => [])
  return posts.map((p) => ({ slug: p.slug.current }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug).catch(() => null)
  if (!post) return {}
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { images: post.mainImage ? [{ url: urlFor(post.mainImage).width(1200).url() }] : [] },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug).catch(() => null)
  if (!post) notFound()

  return (
    <article className="pt-32 pb-24">
      <div className="max-w-screen-2xl mx-auto px-8 mb-8">
        <Link
          href="/blog"
          className="font-label text-xs tracking-widest uppercase text-on-surface-variant hover:text-primary transition-colors border-b border-primary/20 pb-0.5"
        >
          ← The Journal
        </Link>
      </div>

      {/* Hero image */}
      {post.mainImage && (
        <div className="relative aspect-[16/9] overflow-hidden mb-20 max-w-screen-2xl mx-auto px-8">
          <Image
            src={urlFor(post.mainImage).width(1600).height(900).url()}
            alt={post.mainImage.alt ?? post.title}
            fill
            className="object-cover rounded-xl"
            priority
            sizes="100vw"
          />
        </div>
      )}

      {/* Content */}
      <div className="max-w-3xl mx-auto px-8">
        <header className="mb-16">
          {post.categories && post.categories.length > 0 && (
            <div className="flex gap-3 mb-6">
              {post.categories.map((cat) => (
                <span key={cat} className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant/60">
                  {cat}
                </span>
              ))}
            </div>
          )}
          <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-primary leading-tight mb-8">
            {post.title}
          </h1>
          <div className="flex items-center gap-4">
            {post.author?.image && (
              <div className="relative h-10 w-10 overflow-hidden rounded-full bg-surface-container-high">
                <Image
                  src={urlFor(post.author.image).width(80).height(80).url()}
                  alt={post.author.name}
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
            )}
            <div className="font-label text-xs uppercase tracking-widest text-on-surface-variant">
              {post.author?.name && <span className="font-bold">{post.author.name} · </span>}
              <time dateTime={post.publishedAt}>
                {new Date(post.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </time>
            </div>
          </div>
        </header>

        {post.body && <PortableText value={post.body} />}
      </div>
    </article>
  )
}
