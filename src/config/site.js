/**
 * ONYX CRYSTALS — central site configuration.
 * Change business details here; every page reads from this file.
 */
const env = (import.meta.env && import.meta.env.VITE_SITE_URL) || (typeof process !== 'undefined' && process.env.VITE_SITE_URL)
const siteUrl = (env || 'https://harshitjain476493.github.io/oynxcrystal').replace(/\/$/, '')

export const SITE = {
  name: 'ONYX CRYSTALS',
  shortName: 'Onyx Crystals',
  handle: 'onyxcrystals.co',
  // Public address of the shop, without a trailing slash. Set by the build (VITE_SITE_URL);
  // defaults to the free GitHub Pages address. Change it here too if you connect your own domain.
  url: siteUrl,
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

export const ANNOUNCEMENTS = [
  'Shop online · Order on WhatsApp',
  'New: Korean earring combos',
  'Jewellery from ₹99',
]

export const MAX_QTY_PER_ITEM = 10
