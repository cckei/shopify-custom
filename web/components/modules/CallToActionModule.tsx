import Image from 'next/image'
import Link from 'next/link'
import { urlFor } from '@/lib/sanity/client'
import PortableText from '@/components/sanity/PortableTextComponents'
import type { CallToActionModule as CallToActionModuleType, ModuleLink } from '@/lib/sanity/types'

function ModuleLinkButton({ link }: { link: ModuleLink }) {
  const href = link._type === 'linkExternal' ? link.url : link.href
  const label = link.label ?? 'Learn more'
  const external = link._type === 'linkExternal' && link.newWindow

  return (
    <Link
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="inline-block font-label text-xs tracking-widest uppercase px-8 py-4 bg-gradient-to-r from-primary to-primary-container text-white hover:opacity-90 transition-opacity"
    >
      {label}
    </Link>
  )
}

interface Props {
  module: Omit<CallToActionModuleType, '_key'>
}

export default function CallToActionModule({ module }: Props) {
  const imageEl = (
    <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-surface-container-low">
      <Image
        src={urlFor(module.image).width(800).height(1000).url()}
        alt={module.image.alt ?? module.title}
        fill
        className="object-cover"
        sizes="(min-width: 1024px) 50vw, 100vw"
      />
    </div>
  )

  const copyEl = (
    <div className="flex flex-col justify-center space-y-8">
      <h2 className="font-headline text-4xl md:text-5xl text-primary leading-tight">
        {module.title}
      </h2>
      {module.body && (
        <p className="font-body text-lg text-on-surface-variant leading-relaxed">{module.body}</p>
      )}
      {module.link && module.link.length > 0 && (
        <div>
          <ModuleLinkButton link={module.link[0]} />
        </div>
      )}
    </div>
  )

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      {module.layout === 'right' ? (
        <>
          {copyEl}
          {imageEl}
        </>
      ) : (
        <>
          {imageEl}
          {copyEl}
        </>
      )}
    </div>
  )
}
