import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { getProductById } from '../data/products'
import { storage } from '../utils/storage'

const WishlistContext = createContext(null)
const KEY = 'wishlist'

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(() => {
    const saved = storage.get(KEY, [])
    return Array.isArray(saved) ? saved.filter((id) => getProductById(id)) : []
  })

  useEffect(() => storage.set(KEY, ids), [ids])

  const has = useCallback((id) => ids.includes(id), [ids])
  /** Returns true when the product was added, false when removed. */
  const toggle = useCallback(
    (id) => {
      const adding = !ids.includes(id)
      setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev]))
      return adding
    },
    [ids],
  )
  const remove = useCallback((id) => setIds((prev) => prev.filter((x) => x !== id)), [])

  const items = useMemo(() => ids.map(getProductById).filter(Boolean), [ids])

  const value = useMemo(() => ({ ids, items, count: ids.length, has, toggle, remove }), [ids, items, has, toggle, remove])
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export const useWishlist = () => useContext(WishlistContext)
