import Link from 'next/link'
import Image from 'next/image'
import { IconArticle } from '@tabler/icons-react'
import { getPosts } from '@/lib/sanity/queries'
import { urlFor } from '@/lib/sanity/client'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Journal',
  description: 'Read our latest articles and updates.',
}

export default async function BlogPage() {
  const posts = await getPosts(12).catch(() => [])

  return (
    <div className="pt-32 min-h-screen max-w-screen-2xl mx-auto px-8 pb-24">
      <header className="mb-20">
        <span className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-4 block">
          The Journal
        </span>
        <h1 className="font-headline text-5xl md:text-7xl text-primary tracking-tight leading-[1.1]">
          Stories &amp; <span className="italic text-surface-tint">Perspectives</span>
        </h1>
      </header>

      {posts.length === 0 ? (
        <p className="font-body text-on-surface-variant">No posts yet. Check back soon.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {posts.map((post) => (
            <Link key={post._id} href={`/blog/${post.slug.current}`} className="group flex flex-col space-y-6">
              <div className="aspect-[4/5] overflow-hidden bg-surface-container-low rounded-xl relative">
                {post.mainImage ? (
                  <Image
                    src={urlFor(post.mainImage).width(600).height(750).url()}
                    alt={post.mainImage.alt ?? post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-on-surface-variant/20">
                    <IconArticle size={48} stroke={1} />
                  </div>
                )}
              </div>
              <div className="space-y-2">
                {post.categories && post.categories.length > 0 && (
                  <div className="flex gap-2">
                    {post.categories.slice(0, 2).map((cat) => (
                      <span key={cat} className="font-label text-[10px] tracking-widest uppercase text-on-surface-variant/60">
                        {cat}
                      </span>
                    ))}
                  </div>
                )}
                <h2 className="font-headline text-xl text-on-surface group-hover:underline underline-offset-2 line-clamp-2">
                  {post.title}
                </h2>
                {post.excerpt && (
                  <p className="font-body text-sm text-on-surface-variant line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                )}
                <time dateTime={post.publishedAt} className="font-label text-xs text-on-surface-variant/50 uppercase tracking-widest">
                  {new Date(post.publishedAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </time>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
