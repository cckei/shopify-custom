'use client'

import Image from 'next/image'
import Link from 'next/link'
import { IconX, IconShoppingBag, IconTrash } from '@tabler/icons-react'
import { useCart } from '@/context/CartContext'
import type { CartLine } from '@/lib/shopify/types'

const FREE_SHIPPING_THRESHOLD = 200

export default function CartDrawer() {
  const { cart, cartOpen, isLoading, closeCart, updateItem, removeItem } = useCart()
  const lines = cart?.lines.edges.map((e) => e.node) ?? []
  const subtotal = parseFloat(cart?.cost.subtotalAmount.amount ?? '0')
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)

  console.log('lines', lines);

  return (
    <>
      {/* Backdrop */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-[60] bg-primary/20 backdrop-blur-sm"
          onClick={closeCart}
          aria-hidden="true"
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-surface-bright shadow-[0_20px_60px_rgba(0,20,17,0.15)] transition-transform duration-300 ${
          cartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-baseline justify-between px-8 pt-10 pb-6">
          <div className="flex items-baseline gap-3">
            <h2 className="font-headline text-2xl font-bold tracking-tight text-primary">Cart</h2>
            {lines.length > 0 && (
              <span className="font-label text-sm text-on-surface-variant tracking-wider uppercase">
                {cart?.totalQuantity} {cart?.totalQuantity === 1 ? 'Item' : 'Items'}
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-surface-container transition-colors"
            aria-label="Close cart"
          >
            <IconX size={24} stroke={1.5} className="text-primary" />
          </button>
        </div>

        {/* Free shipping progress */}
        {lines.length > 0 && (
          <div className="px-8 pb-6">
            <div className="bg-surface-container-low p-5 rounded-xl">
              <p className="font-body text-sm font-medium text-on-surface mb-3">
                {remaining > 0 ? (
                  <>You are <span className="text-primary font-bold">{formatMoney(remaining, 'USD')}</span> away from free shipping</>
                ) : (
                  <span className="text-primary font-bold">You have free shipping! 🎉</span>
                )}
              </p>
              <div className="w-full h-1.5 bg-surface-variant rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-8 space-y-8 pb-8">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-6 text-center">
              <IconShoppingBag size={48} stroke={1} className="text-on-surface-variant/30" />
              <div>
                <p className="font-headline text-lg text-primary">Your cart is empty</p>
                <p className="font-body text-sm text-on-surface-variant mt-1">Add something beautiful</p>
              </div>
              <button
                onClick={closeCart}
                className="font-label text-xs tracking-widest uppercase text-primary border-b border-primary/30 pb-0.5 hover:border-primary transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            lines.map((line) => (
              <CartLineItem key={line.id} line={line} onUpdate={updateItem} onRemove={removeItem} />
            ))
          )}
        </div>

        {/* Footer */}
        {lines.length > 0 && (
          <div className="p-8 bg-surface-container-low border-t border-outline-variant/10">
            <div className="space-y-3 mb-8">
              <div className="flex justify-between font-body text-on-surface-variant">
                <span>Subtotal</span>
                <span>{formatMoney(subtotal, cart?.cost.subtotalAmount.currencyCode ?? 'USD')}</span>
              </div>
              <div className="flex justify-between font-body text-on-surface-variant">
                <span>Shipping</span>
                <span className="italic">Calculated at checkout</span>
              </div>
              <div className="flex justify-between font-headline text-xl font-bold text-primary pt-2 border-t border-outline-variant/20">
                <span>Total</span>
                <span>{formatMoney(subtotal, cart?.cost.subtotalAmount.currencyCode ?? 'USD')}</span>
              </div>
            </div>
            <a
              href={cart?.checkoutUrl}
              className={`block w-full py-5 bg-gradient-to-r from-primary to-primary-container text-on-primary font-label font-bold tracking-[0.2em] rounded-lg shadow-lg text-center text-sm uppercase hover:-translate-y-0.5 transition-all duration-300 ${isLoading ? 'opacity-50 pointer-events-none' : ''}`}
            >
              Checkout Now
            </a>
            <p className="text-center mt-6">
              <button
                onClick={closeCart}
                className="font-label text-xs text-on-surface-variant uppercase tracking-widest hover:text-primary transition-colors border-b border-primary/20 pb-0.5"
              >
                Continue Shopping
              </button>
            </p>
          </div>
        )}
      </div>
    </>
  )
}

function CartLineItem({
  line,
  onUpdate,
  onRemove,
}: {
  line: CartLine
  onUpdate: (id: string, qty: number) => Promise<void>
  onRemove: (id: string) => Promise<void>
}) {
  const { merchandise } = line
  return (
    <div className="flex gap-4 items-start">
      <div className="w-24 h-32 bg-surface-container-low rounded overflow-hidden flex-shrink-0">
        {merchandise.image && (
          <Image
            src={merchandise.image.url}
            alt={merchandise.image.altText ?? merchandise.title}
            width={96}
            height={128}
            className="w-full h-full object-cover"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col h-32 justify-between">
        <div>
          <div className="flex justify-between items-start">
            <Link href={`/products/${merchandise.product.handle}`} className="font-headline text-lg text-primary leading-tight hover:underline">
              {merchandise.product.title}
            </Link>
            <button
              onClick={() => onRemove(line.id)}
              className="text-on-surface-variant hover:text-error transition-colors ml-2"
              aria-label="Remove item"
            >
              <IconTrash size={18} stroke={1.5} />
            </button>
          </div>
          {merchandise.selectedOptions.filter((o) => o.name !== 'Title').map((o) => (
            <p key={o.name} className="font-body text-xs text-on-surface-variant mt-1 uppercase tracking-widest">
              {o.value}
            </p>
          ))}
        </div>
        <div className="flex justify-between items-end">
          <div className="flex items-center border border-outline-variant/30 rounded overflow-hidden">
            <button
              onClick={() => onUpdate(line.id, line.quantity - 1)}
              disabled={line.quantity <= 1}
              className="px-3 py-1 hover:bg-surface-container transition-colors disabled:opacity-40 font-body"
            >
              −
            </button>
            <span className="px-3 py-1 font-label text-sm border-x border-outline-variant/30">
              {line.quantity}
            </span>
            <button
              onClick={() => onUpdate(line.id, line.quantity + 1)}
              className="px-3 py-1 hover:bg-surface-container transition-colors font-body"
            >
              +
            </button>
          </div>
          <span className="font-label text-base font-semibold text-primary">
            {formatMoney(parseFloat(line.cost.totalAmount.amount), line.cost.totalAmount.currencyCode)}
          </span>
        </div>
      </div>
    </div>
  )
}

function formatMoney(amount: number, currencyCode: string) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: currencyCode }).format(amount)
}
