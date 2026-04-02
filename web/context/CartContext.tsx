'use client'

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react'
import { createCart, addToCart, updateCart, removeFromCart, getCart } from '@/lib/shopify/queries'
import type { Cart } from '@/lib/shopify/types'

const CART_ID_KEY = 'shopify_cart_id'

interface CartContextValue {
  cart: Cart | null
  cartOpen: boolean
  isLoading: boolean
  openCart: () => void
  closeCart: () => void
  addItem: (merchandiseId: string, quantity?: number) => Promise<void>
  updateItem: (lineId: string, quantity: number) => Promise<void>
  removeItem: (lineId: string) => Promise<void>
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // Load or restore cart on mount
  useEffect(() => {
    const cartId = localStorage.getItem(CART_ID_KEY)
    if (!cartId) return

    getCart(cartId)
      .then((c) => {
        if (c) setCart(c)
        else localStorage.removeItem(CART_ID_KEY)
      })
      .catch(() => localStorage.removeItem(CART_ID_KEY))
  }, [])

  const openCart = useCallback(() => setCartOpen(true), [])
  const closeCart = useCallback(() => setCartOpen(false), [])

  const addItem = useCallback(
    async (merchandiseId: string, quantity = 1) => {
      setIsLoading(true)
      try {
        let updatedCart: Cart

        if (!cart) {
          updatedCart = await createCart([{ merchandiseId, quantity }])
          localStorage.setItem(CART_ID_KEY, updatedCart.id)
        } else {
          updatedCart = await addToCart(cart.id, [{ merchandiseId, quantity }])
        }

        setCart(updatedCart)
        setCartOpen(true)
      } finally {
        setIsLoading(false)
      }
    },
    [cart]
  )

  const updateItem = useCallback(
    async (lineId: string, quantity: number) => {
      if (!cart) return
      setIsLoading(true)
      try {
        const updatedCart = await updateCart(cart.id, [{ id: lineId, quantity }])
        setCart(updatedCart)
      } finally {
        setIsLoading(false)
      }
    },
    [cart]
  )

  const removeItem = useCallback(
    async (lineId: string) => {
      if (!cart) return
      setIsLoading(true)
      try {
        const updatedCart = await removeFromCart(cart.id, [lineId])
        setCart(updatedCart)
      } finally {
        setIsLoading(false)
      }
    },
    [cart]
  )

  return (
    <CartContext.Provider
      value={{ cart, cartOpen, isLoading, openCart, closeCart, addItem, updateItem, removeItem }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
