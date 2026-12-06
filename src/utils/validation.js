/** Normalise Indian mobile numbers: strips spaces, dashes, +91 / 0 prefixes. */
export const normalisePhone = (value = '') => {
  let digits = value.replace(/\D/g, '')
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2)
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1)
  return digits
}

export const isValidIndianMobile = (value) => /^[6-9]\d{9}$/.test(normalisePhone(value))
export const isValidPin = (value = '') => /^[1-9]\d{5}$/.test(value.trim())
export const isValidEmail = (value = '') => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())

export const validateCheckout = (form) => {
  const errors = {}
  if (!form.name?.trim() || form.name.trim().length < 2) errors.name = 'Please enter your full name.'
  if (!form.phone?.trim()) errors.phone = 'Please enter your mobile number.'
  else if (!isValidIndianMobile(form.phone)) errors.phone = 'Enter a valid 10-digit Indian mobile number.'
  if (form.email?.trim() && !isValidEmail(form.email)) errors.email = 'This email address looks incomplete.'
  if (!form.address?.trim() || form.address.trim().length < 4) errors.address = 'Please enter your house number and street.'
  if (!form.locality?.trim()) errors.locality = 'Please enter your area or locality.'
  if (!form.city?.trim()) errors.city = 'Please enter your city.'
  if (!form.state?.trim()) errors.state = 'Please select your state.'
  if (!form.pin?.trim()) errors.pin = 'Please enter your PIN code.'
  else if (!isValidPin(form.pin)) errors.pin = 'PIN code should be 6 digits.'
  return errors
}
