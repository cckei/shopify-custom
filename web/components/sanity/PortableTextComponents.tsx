import Image from 'next/image'
import { PortableText as BasePortableText } from '@portabletext/react'
import { urlFor } from '@/lib/sanity/client'
import type { PortableTextContent, SanityImage } from '@/lib/sanity/types'

const components = {
  types: {
    image: ({ value }: { value: SanityImage & { alt?: string; caption?: string } }) => {
      const imageUrl = urlFor(value).width(1200).url()
      return (
        <figure className="my-8">
          <div className="relative aspect-video overflow-hidden rounded-xl">
            <Image src={imageUrl} alt={value.alt ?? ''} fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
          </div>
          {value.caption && (
            <figcaption className="mt-2 text-center text-sm text-neutral-500">
              {value.caption}
            </figcaption>
          )}
        </figure>
      )
    },
  },
  marks: {
    link: ({
      value,
      children,
    }: {
      value?: { href: string; blank?: boolean }
      children: React.ReactNode
    }) => (
      <a
        href={value?.href}
        target={value?.blank ? '_blank' : undefined}
        rel={value?.blank ? 'noopener noreferrer' : undefined}
        className="underline underline-offset-2 hover:text-neutral-600"
      >
        {children}
      </a>
    ),
  },
}

export default function PortableText({ value }: { value: PortableTextContent }) {
  return (
    <div className="prose prose-neutral max-w-none">
      <BasePortableText value={value} components={components} />
    </div>
  )
}
