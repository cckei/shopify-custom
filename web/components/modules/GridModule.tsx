import Image from 'next/image'
import { urlFor } from '@/lib/sanity/client'
import PortableText from '@/components/sanity/PortableTextComponents'
import type { GridModule as GridModuleType } from '@/lib/sanity/types'

interface Props {
  module: Omit<GridModuleType, '_key'>
}

export default function GridModule({ module }: Props) {
  const { items = [] } = module
  

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
      
      {items.map((item, i) => {
        const image = item.image
        const hasAsset = image?.asset != null

        return (
        <div key={item._key ?? i} className="space-y-5">
          <div className="relative aspect-square overflow-hidden rounded-xl bg-surface-container-low">
            {hasAsset ? (
              <Image
                src={urlFor(image).width(600).height(600).url()}
                alt={image.alt ?? item.title}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              />
            ) : (
              <div
                className="absolute inset-0 flex items-center justify-center font-body text-xs text-on-surface-variant/40"
                aria-hidden
              >
                No image
              </div>
            )}
          </div>
          <div className="space-y-3">
            <h3 className="font-headline text-xl text-primary">{item.title}</h3>
            {item.body && (
              <div className="font-body text-sm text-on-surface-variant leading-relaxed">
                <PortableText value={item.body} />
              </div>
            )}
          </div>
        </div>
        )
      })}
    </div>
  )
}
