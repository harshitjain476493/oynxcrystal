import { useCallback, useEffect, useState } from 'react'
import { getProductById } from '../data/products'
import { storage } from '../utils/storage'

const KEY = 'recently-viewed'
const LIMIT = 8

export function useRecentlyViewed(currentId) {
  const [ids, setIds] = useState(() => storage.get(KEY, []))

  const track = useCallback((id) => {
    setIds((prev) => {
      const next = [id, ...prev.filter((x) => x !== id)].slice(0, LIMIT)
      storage.set(KEY, next)
      return next
    })
  }, [])

  useEffect(() => {
    if (currentId) track(currentId)
  }, [currentId, track])

  const products = ids
    .filter((id) => id !== currentId)
    .map(getProductById)
    .filter(Boolean)

  return { products, track }
}
