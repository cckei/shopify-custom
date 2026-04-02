import Image from 'next/image'
import Link from 'next/link'
import { urlFor } from '@/lib/sanity/client'
import type { ImagesModule as ImagesModuleType, ImageFeatureModule } from '@/lib/sanity/types'

function ImageFeatureItem({ feature, fullWidth }: { feature: ImageFeatureModule; fullWidth?: boolean }) {
  const imgEl = (
    <div className={`relative overflow-hidden rounded-xl bg-surface-container-low ${fullWidth ? 'aspect-[16/9]' : 'aspect-[3/4]'}`}>
      <Image
        src={urlFor(feature.image).width(fullWidth ? 1200 : 700).url()}
        alt={feature.image.alt ?? feature.heading}
        fill
        className="object-cover"
        sizes={fullWidth ? '100vw' : '(min-width: 768px) 50vw, 100vw'}
      />
      {/* Caption variant */}
      {feature.variant === 'caption' && feature.caption && (
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-primary/80 to-transparent p-6">
          <p className="font-body text-sm text-white leading-relaxed">{feature.caption}</p>
        </div>
      )}
      {/* CTA overlay variant */}
      {feature.variant === 'callToAction' && feature.callToAction && (
        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-primary/90 to-transparent p-8">
          {feature.callToAction.title && (
            <p className="font-headline text-xl text-white mb-3">{feature.callToAction.title}</p>
          )}
          {feature.callToAction.link && feature.callToAction.link.length > 0 && (() => {
            const l = feature.callToAction!.link![0]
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
  )

  return (
    <div className="space-y-4">
      {imgEl}
      <p className="font-headline text-lg text-primary">{feature.heading}</p>
    </div>
  )
}

interface Props {
  module: Omit<ImagesModuleType, '_key'>
}

export default function ImagesModule({ module }: Props) {
  const { imageFeatures = [], fullWidth, verticalAlign = 'top' } = module
  const isSingle = imageFeatures.length === 1

  const alignClass =
    verticalAlign === 'center' ? 'items-center' : verticalAlign === 'bottom' ? 'items-end' : 'items-start'

  if (isSingle && fullWidth) {
    return <ImageFeatureItem feature={imageFeatures[0]} fullWidth />
  }

  return (
    <div className={`grid grid-cols-1 md:grid-cols-${isSingle ? '1' : '2'} gap-8 ${alignClass}`}>
      {imageFeatures.map((f, i) => (
        <ImageFeatureItem key={f._key ?? i} feature={f} />
      ))}
    </div>
  )
}
