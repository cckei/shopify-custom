import Link from 'next/link'
import { IconArrowRight } from '@tabler/icons-react'
import type { SiteSettings } from '@/lib/sanity/types'

interface FooterProps {
  settings: SiteSettings | null
}

export default function Footer({ settings }: FooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer className="w-full pt-24 pb-12 bg-surface-container-low">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-8 max-w-screen-2xl mx-auto">

        {/* Brand */}
        <div className="space-y-6">
          <div className="font-headline text-xl font-semibold text-primary">
            {settings?.title ?? 'Atelier'}
          </div>
          <p className="font-body text-sm leading-relaxed text-on-surface-variant">
            {settings?.description ?? 'A digital destination for curated objects, slow fashion, and the philosophy of refined living.'}
          </p>
        </div>

        {/* Shop */}
        <div className="space-y-6">
          <h4 className="font-label text-xs font-bold tracking-widest uppercase text-primary">Shop</h4>
          <ul className="space-y-4">
            {[
              { label: 'Collections', href: '/collections' },
              { label: 'New Arrivals', href: '/products' },
              { label: 'Archive', href: '/products' },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="font-body text-sm text-on-surface-variant hover:text-primary underline-offset-4 hover:underline transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Service */}
        <div className="space-y-6">
          <h4 className="font-label text-xs font-bold tracking-widest uppercase text-primary">Service</h4>
          <ul className="space-y-4">
            {[
              { label: 'Sustainability', href: '#' },
              { label: 'Shipping', href: '#' },
              { label: 'Returns', href: '#' },
              { label: 'Privacy Policy', href: '#' },
            ].map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="font-body text-sm text-on-surface-variant hover:text-primary underline-offset-4 hover:underline transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div className="space-y-6">
          <h4 className="font-label text-xs font-bold tracking-widest uppercase text-primary">Newsletter</h4>
          <div className="relative">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-transparent border-0 border-b border-primary/20 py-3 text-sm font-body text-primary placeholder:text-primary/30 focus:outline-none focus:border-primary transition-colors"
            />
            <button
              className="absolute right-0 top-1/2 -translate-y-1/2 text-primary hover:opacity-60 transition-opacity"
              aria-label="Subscribe"
            >
              <IconArrowRight size={20} stroke={1.5} className="text-primary" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-screen-2xl mx-auto px-8 mt-24 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-primary/5 pt-12">
        <p className="font-body text-sm text-on-surface-variant">
          © {year} {settings?.title ?? 'Atelier Digital'}. All rights reserved.
        </p>
        <div className="flex gap-8">
          <Link href="/blog" className="font-body text-sm text-on-surface-variant hover:text-primary transition-colors">
            Journal
          </Link>
          <Link href="#" className="font-body text-sm text-on-surface-variant hover:text-primary transition-colors">
            Instagram
          </Link>
        </div>
      </div>
    </footer>
  )
}
