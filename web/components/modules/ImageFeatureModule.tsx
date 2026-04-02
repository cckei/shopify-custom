import Image from 'next/image'
import Link from 'next/link'
import { urlFor } from '@/lib/sanity/client'
import PortableText from '@/components/sanity/PortableTextComponents'
import type { ImageFeatureModule as ImageFeatureModuleType } from '@/lib/sanity/types'

interface Props {
  module: Omit<ImageFeatureModuleType, '_key'>
}

export default function ImageFeatureModule({ module }: Props) {
  const { heading, image, variant = 'simple', caption, callToAction, body } = module

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      {/* Image side */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface-container-low">
        <Image
          src={urlFor(image).width(800).height(1000).url()}
          alt={image.alt ?? heading}
          fill
          className="object-cover"
          sizes="(min-width: 768px) 50vw, 100vw"
        />
        {/* Caption overlay */}
        {variant === 'caption' && caption && (
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-primary/80 to-transparent p-6">
            <p className="font-body text-sm text-white leading-relaxed">{caption}</p>
          </div>
        )}
        {/* CTA overlay */}
        {variant === 'callToAction' && callToAction && (
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-primary/90 to-transparent p-8">
            {callToAction.title && (
              <p className="font-headline text-xl text-white mb-3">{callToAction.title}</p>
            )}
            {callToAction.link && callToAction.link.length > 0 && (() => {
              const l = callToAction.link![0]
              const href = l._type === 'linkExternal' ? l.url : l.href
              return (
                <Link
                  href={href}
                  className="font-label text-xs tracking-widest uppercase border border-white/50 px-5 py-2 text-white hover:bg-white hover:text-primary transition-colors"
                >
                  {l.label ?? 'View'}
                </Link>
              )
            })()}
          </div>
        )}
      </div>

      {/* Copy side */}
      <div className="space-y-6">
        <h2 className="font-headline text-4xl md:text-5xl text-primary leading-tight">{heading}</h2>
        {body && <PortableText value={body} />}
      </div>
    </div>
  )
}
