'use client'

import { useState } from 'react'
import { IconPlus } from '@tabler/icons-react'
import PortableText from '@/components/sanity/PortableTextComponents'
import type { AccordionModule as AccordionModuleType } from '@/lib/sanity/types'

interface Props {
  module: Omit<AccordionModuleType, '_key'>
}

function AccordionItem({
  title,
  body,
  index,
}: {
  title: string
  body?: AccordionModuleType['groups'][number]['body']
  index: number
}) {
  const [open, setOpen] = useState(index === 0)
  return (
    <div className="border-b border-outline-variant/20">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between py-6 text-left"
      >
        <span className="font-body font-bold text-xl text-primary">{title}</span>
        <IconPlus
          size={20}
          stroke={1.5}
          className="text-on-surface-variant transition-transform duration-300"
          style={{ transform: open ? 'rotate(45deg)' : 'rotate(0deg)' }}
        />
      </button>
      <div
        className="overflow-hidden transition-all duration-300"
        style={{ maxHeight: open ? '800px' : '0px' }}
      >
        {body && (
          <div className="pb-6">
            <PortableText value={body} />
          </div>
        )}
      </div>
    </div>
  )
}

export default function AccordionModule({ module }: Props) {
  return (
    <div className="divide-y-0">
      {module.groups?.map((group, i) => (
        <AccordionItem key={group._key ?? i} title={group.title} body={group.body} index={i} />
      ))}
    </div>
  )
}
