'use client'

import { useState } from 'react'
import { IconPlus } from '@tabler/icons-react'
import PortableText from '@/components/sanity/PortableTextComponents'
import type { AccordionGroupModule as AccordionGroupModuleType } from '@/lib/sanity/types'

interface Props {
  module: Omit<AccordionGroupModuleType, '_key'>
}

export default function AccordionGroupModule({ module }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-outline-variant/20">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between py-6 text-left group"
      >
        <span className="font-headline text-xl text-primary">{module.title}</span>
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
        {module.body && (
          <div className="pb-6">
            <PortableText value={module.body} />
          </div>
        )}
      </div>
    </div>
  )
}
