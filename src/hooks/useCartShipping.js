import usePincode from './usePincode'
import useShippingQuote from './useShippingQuote'
import { cartSubtotal } from '../utils/pricing'
import { parcelWeight } from '../utils/shipping'

/** Shipping quote for a list of bag lines (defaults to the customer's saved pincode). */
export default function useCartShipping(items, pinOverride) {
  const [saved] = usePincode()
  const pin = pinOverride ?? saved
  return useShippingQuote(pin, cartSubtotal(items), parcelWeight(items))
}
