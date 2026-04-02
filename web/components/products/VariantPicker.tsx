'use client'

import { useState, useCallback } from 'react'
import { useCart } from '@/context/CartContext'
import type { Product, ProductVariant } from '@/lib/shopify/types'

interface VariantPickerProps {
  product: Product
}

export default function VariantPicker({ product }: VariantPickerProps) {
  const { addItem, isLoading } = useCart()
  const variants = product.variants.edges.map((e) => e.node)

  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {}
    product.options.forEach((opt) => { init[opt.name] = opt.values[0] })
    return init
  })
  const [addedToCart, setAddedToCart] = useState(false)

  const selectedVariant = findVariant(variants, selectedOptions)

  const handleOptionChange = useCallback((name: string, value: string) => {
    setSelectedOptions((prev) => ({ ...prev, [name]: value }))
    setAddedToCart(false)
  }, [])

  const handleAddToCart = useCallback(async () => {
    if (!selectedVariant) return
    await addItem(selectedVariant.id)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2500)
  }, [selectedVariant, addItem])

  const price = selectedVariant?.price ?? product.priceRange.minVariantPrice
  const compareAt = selectedVariant?.compareAtPrice
  const onSale = compareAt && parseFloat(compareAt.amount) > 0 && parseFloat(compareAt.amount) > parseFloat(price.amount)
  const hasOptions = product.options.length > 0 && !(product.options.length === 1 && product.options[0].name === 'Title')

  return (
    <div className="space-y-8">
      {/* Price */}
      <div className="flex items-baseline gap-4">
        <span className="font-label text-2xl text-primary">
          {formatMoney(price.amount, price.currencyCode)}
        </span>
        {onSale && (
          <span className="font-label text-lg text-on-surface-variant line-through">
            {formatMoney(compareAt.amount, compareAt.currencyCode)}
          </span>
        )}
      </div>

      {/* Options */}
      {hasOptions && product.options.map((option) => (
        <div key={option.id} className="space-y-4">
          <p className="font-label text-xs font-bold tracking-widest uppercase text-on-surface">
            {option.name}:{' '}
            <span className="font-normal text-on-surface-variant">{selectedOptions[option.name]}</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {option.values.map((value) => {
              const isSelected = selectedOptions[option.name] === value
              const testVariant = findVariant(variants, { ...selectedOptions, [option.name]: value })
              const isAvailable = testVariant?.availableForSale ?? false

              return (
                <button
                  key={value}
                  onClick={() => handleOptionChange(option.name, value)}
                  disabled={!isAvailable}
                  className={`px-4 py-2 font-label text-sm transition-colors rounded-lg border ${
                    isSelected
                      ? 'border-primary bg-primary text-on-primary'
                      : isAvailable
                      ? 'border-outline-variant/30 text-on-surface hover:border-primary'
                      : 'border-outline-variant/20 text-on-surface-variant/40 line-through cursor-not-allowed'
                  }`}
                >
                  {value}
                </button>
              )
            })}
          </div>
        </div>
      ))}

      {/* Add to cart */}
      <div className="space-y-4 pt-2">
        <button
          onClick={handleAddToCart}
          disabled={!selectedVariant?.availableForSale || isLoading}
          className={`w-full py-6 font-label font-bold text-sm tracking-widest uppercase rounded-lg shadow-lg transition-all duration-300 ${
            addedToCart
              ? 'bg-surface-tint text-on-primary'
              : selectedVariant?.availableForSale
              ? 'bg-gradient-to-r from-primary to-primary-container text-on-primary hover:-translate-y-1'
              : 'bg-surface-container text-on-surface-variant cursor-not-allowed'
          }`}
        >
          {isLoading ? 'Adding…' : addedToCart ? '✓ Added to Cart' : selectedVariant?.availableForSale ? 'Add to Cart' : 'Sold Out'}
        </button>
      </div>
    </div>
  )
}

function findVariant(variants: ProductVariant[], selectedOptions: Record<string, string>) {
  return variants.find((v) =>
    v.selectedOptions.every((opt) => selectedOptions[opt.name] === opt.value)
  )
}

function formatMoney(amount: string, currencyCode: string) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: currencyCode }).format(parseFloat(amount))
}
