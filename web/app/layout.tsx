import type { Metadata } from 'next'
import { Italiana, Noto_Serif, Manrope } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/context/CartContext'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import CartDrawer from '@/components/layout/CartDrawer'
import { getSiteSettings } from '@/lib/sanity/queries'

const italiana = Italiana({ weight: '400', subsets: ['latin'], variable: '--font-italiana' })
const notoSerif = Noto_Serif({ subsets: ['latin'], variable: '--font-noto-serif' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' })

export const metadata: Metadata = {
  title: {
    default: 'Atelier',
    template: '%s | Atelier',
  },
  description: 'A curated destination for refined living.',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings().catch(() => null)

  return (
    <html lang="en" className={`${italiana.variable} ${notoSerif.variable} ${manrope.variable}`} suppressHydrationWarning>
      <body className="bg-background text-on-background antialiased" suppressHydrationWarning>
        <CartProvider>
          <Header settings={settings} />
          <main className="min-h-screen">{children}</main>
          <Footer settings={settings} />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  )
}
