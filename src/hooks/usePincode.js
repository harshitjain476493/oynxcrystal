import { useSyncExternalStore } from 'react'
import { storage } from '../utils/storage'

/** The customer's delivery pincode, shared by the product page, bag and checkout. */
const KEY = 'pincode'
const EVENT = 'onyx:pincode'

const subscribe = (cb) => {
  window.addEventListener(EVENT, cb)
  window.addEventListener('storage', cb)
  return () => {
    window.removeEventListener(EVENT, cb)
    window.removeEventListener('storage', cb)
  }
}
const read = () => storage.get(KEY, '') || ''

export const setPincode = (pin) => {
  if (pin) storage.set(KEY, pin)
  else storage.remove(KEY)
  window.dispatchEvent(new Event(EVENT))
}

export default function usePincode() {
  const pin = useSyncExternalStore(subscribe, read, () => '')
  return [pin, setPincode]
}
