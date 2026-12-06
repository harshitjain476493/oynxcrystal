import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getProductById } from '../data/products'
import { storage } from '../utils/storage'
import { cartCount, cartSubtotal } from '../utils/pricing'
import { itemKey, priceFor } from '../utils/variants'
import { MAX_QTY_PER_ITEM } from '../config/site'

const CartContext = createContext(null)
const KEY = 'cart'

const clampQty = (q) => Math.max(1, Math.min(MAX_QTY_PER_ITEM, Math.floor(Number(q) || 1)))

/**
 * Stored lines are minimal ({key, productId, variants, quantity}).
 * Names, prices and images are always read fresh from products.js,
 * so editing the catalogue never leaves stale prices in someone's bag.
 */
export function CartProvider({ children }) {
  const [lines, setLines] = useState(() => {
    const saved = storage.get(KEY, [])
    return Array.isArray(saved) ? saved.filter((l) => getProductById(l.productId)) : []
  })

  useEffect(() => storage.set(KEY, lines), [lines])

  // Keep multiple tabs in sync
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === `onyx:${KEY}`) setLines(storage.get(KEY, []))
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const items = useMemo(
    () =>
      lines
        .map((l) => {
          const product = getProductById(l.productId)
          if (!product) return null
          return {
            key: l.key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            image: product.images[0],
            category: product.category,
            availability: product.availability,
            variants: l.variants || {},
            price: priceFor(product, l.variants),
            originalPrice: product.originalPrice,
            quantity: clampQty(l.quantity),
            shippingWeightKg: product.shippingWeightKg,
          }
        })
        .filter(Boolean),
    [lines],
  )

  const addItem = useCallback((product, quantity = 1, variants = {}) => {
    const key = itemKey(product.id, variants)
    setLines((prev) => {
      const existing = prev.find((l) => l.key === key)
      if (existing) {
        return prev.map((l) => (l.key === key ? { ...l, quantity: clampQty(l.quantity + quantity) } : l))
      }
      return [...prev, { key, productId: product.id, variants, quantity: clampQty(quantity) }]
    })
  }, [])

  const updateQuantity = useCallback((key, quantity) => {
    setLines((prev) => prev.map((l) => (l.key === key ? { ...l, quantity: clampQty(quantity) } : l)))
  }, [])

  const removeItem = useCallback((key) => setLines((prev) => prev.filter((l) => l.key !== key)), [])
  const clearCart = useCallback(() => setLines([]), [])

  const value = useMemo(
    () => ({
      items,
      count: cartCount(items),
      subtotal: cartSubtotal(items),
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      maxQty: MAX_QTY_PER_ITEM,
    }),
    [items, addItem, updateQuantity, removeItem, clearCart],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
