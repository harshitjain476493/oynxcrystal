/**
 * Product categories. `slug` is used in URLs (/shop?category=necklaces)
 * and must match `category` on each product in products.js.
 */
export const categories = [
  {
    slug: 'necklaces',
    name: 'Necklaces & Pendants',
    shortName: 'Necklaces',
    description: 'Delicate gold-tone pendants: moons, hearts, bows, tulips and blossoms.',
    image: '/images/products/heart-pendant-necklace-stainless-steel-1.webp',
  },
  {
    slug: 'earrings',
    name: 'Earrings',
    shortName: 'Earrings',
    description: 'Korean pearl combos, oxidised jhumkas and kundan-style jhoomars.',
    image: '/images/products/kundan-style-jhoomar-earrings-polki-1.webp',
  },
  {
    slug: 'bracelets',
    name: 'Bracelets',
    shortName: 'Bracelets',
    description: 'Clover, tulip and floral charm bracelets for everyday wear.',
    image: '/images/products/pink-floral-charm-bracelet-1.webp',
  },
  {
    slug: 'sets',
    name: 'Jewellery Sets',
    shortName: 'Sets',
    description: 'Coordinated necklace and earring sets for occasions.',
    image: '/images/products/crystal-ad-necklace-earrings-maangtika-set-1.webp',
  },
  {
    slug: 'gift-hampers',
    name: 'Gift Hampers',
    shortName: 'Hampers',
    description: 'Curated hampers and mystery chocolate-jewellery surprises.',
    image: '/images/products/premium-birthday-gift-hamper-for-her-1.webp',
  },
]

export const getCategory = (slug) => categories.find((c) => c.slug === slug)
