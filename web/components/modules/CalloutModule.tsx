import Link from 'next/link'
import type { CalloutModule as CalloutModuleType } from '@/lib/sanity/types'

interface Props {
  module: Omit<CalloutModuleType, '_key'>
}

export default function CalloutModule({ module }: Props) {
  const link = module.link?.[0]
  const href = link ? (link._type === 'linkExternal' ? link.url : link.href) : null

  return (
    <div className="text-center border-l-2 border-primary py-[10vh] px-10 bg-surface-container-low rounded-r-xl space-y-6">
      <p className="font-headline text-4xl md:text-5xl text-primary leading-relaxed italic">
        &ldquo;{module.text}&rdquo;
      </p>
      {href && (
        <Link
          href={href}
          target={link?._type === 'linkExternal' && link.newWindow ? '_blank' : undefined}
          className="font-label text-xs tracking-widest uppercase border-b border-primary/30 pb-0.5 hover:border-primary transition-colors"
        >
          {link?.label ?? 'Read more'} →
        </Link>
      )}
    </div>
  )
}
