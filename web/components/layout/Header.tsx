'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { IconShoppingBag, IconMenu2, IconX } from '@tabler/icons-react'
import { useCart } from '@/context/CartContext'
import type { SiteSettings } from '@/lib/sanity/types'

interface HeaderProps {
  settings: SiteSettings | null
}

export default function Header({ settings }: HeaderProps) {
  const { cart, openCart } = useCart()
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  const totalQuantity = cart?.totalQuantity ?? 0
  const navLinks = settings?.navigation ?? []
  const siteTitle = settings?.title ?? 'Atelier'

  function isActive(href: string) {
    return href === '/' ? pathname === '/' : pathname.startsWith(href)
  }

  function closeMobile() {
    setMobileOpen(false)
  }

  return (
    <>
      <nav className="glass-nav fixed top-0 w-full z-50 shadow-[0_20px_40px_rgba(0,20,17,0.06)]">
        <div className="relative flex justify-between items-center px-8 py-6 w-full max-w-screen-2xl mx-auto">

          {/* Logo */}
          <Link
            href="/"
            className="font-headline text-2xl tracking-tight text-primary"
            onClick={closeMobile}
          >
            {siteTitle}
          </Link>

          {/* Desktop nav */}
          <div className="absolute left-0 right-0 w-full flex justify-center">
            <div className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link._key}
                  href={link.href}
                  target={link.newWindow ? '_blank' : undefined}
                  rel={link.newWindow ? 'noopener noreferrer' : undefined}
                  className={`font-body tracking-tight text-lg transition-colors ${
                    isActive(link.href)
                      ? 'text-primary border-b-2 border-primary pb-0.5'
                      : 'text-primary/60 hover:text-primary'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-6">
            {/* Cart */}
            <button
              onClick={openCart}
              className="relative hover:opacity-70 transition-opacity"
              aria-label={`Open cart, ${totalQuantity} items`}
            >
              <IconShoppingBag size={24} stroke={1.5} className="text-primary" />
              {totalQuantity > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-on-primary">
                  {totalQuantity > 9 ? '9+' : totalQuantity}
                </span>
              )}
            </button>

            {/* Hamburger — mobile only */}
            <button
              className="md:hidden hover:opacity-70 transition-opacity"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen
                ? <IconX size={24} stroke={1.5} className="text-primary" />
                : <IconMenu2 size={24} stroke={1.5} className="text-primary" />
              }
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          onClick={closeMobile}
          aria-hidden="true"
        />
      )}
      <div
        className={`fixed top-0 left-0 h-full w-4/5 max-w-sm z-50 md:hidden
          bg-white/95 backdrop-blur-xl shadow-2xl flex flex-col pt-28 pb-12 px-8
          transition-transform duration-300 ease-in-out
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
        aria-hidden={!mobileOpen}
      >
        <nav className="flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link._key}
              href={link.href}
              target={link.newWindow ? '_blank' : undefined}
              rel={link.newWindow ? 'noopener noreferrer' : undefined}
              onClick={closeMobile}
              className={`font-headline text-2xl py-4 border-b border-outline-variant/10 transition-colors ${
                isActive(link.href) ? 'text-primary' : 'text-primary/50 hover:text-primary'
              }`}
            >
              {link.label}
            </Link>
          ))}
          {navLinks.length === 0 && (
            <p className="font-body text-sm text-on-surface-variant/50 mt-4">
              No navigation links yet — add them in Sanity Studio → Site Settings.
            </p>
          )}
        </nav>
      </div>
    </>
  )
}
