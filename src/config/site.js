/**
 * ONYX CRYSTALS — central site configuration.
 * Change business details here; every page reads from this file.
 */
export const SITE = {
  name: 'ONYX CRYSTALS',
  shortName: 'Onyx Crystals',
  handle: 'onyxcrystals.co',
  // TODO: replace with the final production domain once it is connected on Netlify.
  url: 'https://oynxcrystals.netlify.app',
  tagline: 'Crystal jewellery for timeless beauty',
  // Taken from the brand's WhatsApp Business catalogue description.
  description:
    'A jewellery brand crafted for women who love timeless beauty. Delicate crystal jewellery, minimal designs and elegant pieces perfect for daily wear, gifting and special moments.',
  whatsappNumber: '919630729127', // country code + number, digits only
  whatsappDisplay: '+91 96307 29127',
  instagramUrl: 'https://www.instagram.com/onyxcrystals.co/',
  whatsappCatalogueUrl: 'https://wa.me/c/919630729127',
  email: null, // add a public email address here if the business wants one shown
}

/**
 * Shipping shown at checkout.
 * enabled=false  -> the site says shipping is confirmed on WhatsApp (current behaviour).
 * enabled=true   -> flatFee is added to the estimate, and waived at/above freeAbove (if set).
 */
export const SHIPPING = {
  enabled: false,
  flatFee: 0,
  freeAbove: null,
}

export const ANNOUNCEMENTS = [
  'Shop online · Order on WhatsApp',
  'New: Korean earring combos',
  'Jewellery from ₹99',
]

export const MAX_QTY_PER_ITEM = 10
