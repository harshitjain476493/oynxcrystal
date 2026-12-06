import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const UIContext = createContext(null)

export function UIProvider({ children }) {
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [quickView, setQuickView] = useState(null) // product or null

  const openCart = useCallback(() => setCartOpen(true), [])
  const closeCart = useCallback(() => setCartOpen(false), [])
  const openQuickView = useCallback((p) => setQuickView(p), [])
  const closeQuickView = useCallback(() => setQuickView(null), [])

  const value = useMemo(
    () => ({ cartOpen, openCart, closeCart, searchOpen, setSearchOpen, quickView, openQuickView, closeQuickView }),
    [cartOpen, openCart, closeCart, searchOpen, quickView, openQuickView, closeQuickView],
  )
  return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}

export const useUI = () => useContext(UIContext)
