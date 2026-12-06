/**
 * Instagram gallery on the homepage.
 * `url` = the real post. `image` = a square image saved in /public/images/instagram/.
 * Tiles currently show product photos; replace with an export of each post if you like.
 */
const posts = [
  'De4hBHyNQzx', 'DezcLmst0ev', 'Del4HA5E1sh', 'DeW8zwktp6b', 'DeWRPrdEz0V', 'Dd4HFyijRxX',
  'Dd1l_QLNqL2', 'Ddoh_-3zIVJ', 'Ddl-R6TzxyV', 'DdeWBW2jdOe', 'DdWhN9dDWbs', 'DdT6ByljaWx',
  'DdRgwzSttbr', 'DdO8hp9hrXj', 'DdJm1d-th-z', 'Dc8xxbJNNQK', 'Db0ikvyTvWx',
]

// Product photos used as gallery tiles until each post's own image is exported.
const tiles = [
  'four-leaf-clover-bracelet-2',
  'oxidised-silver-jhumka-earrings-combo-set-of-3-1',
  'raksha-bandhan-gift-hamper-for-sister-1',
  'pink-flower-pendant-necklace-1',
  'kundan-style-jhoomar-earrings-polki-2',
  'mystery-premium-chocolate-jewellery-box-1',
]

export const instagramPosts = posts.map((code, i) => ({
  id: code,
  url: `https://www.instagram.com/p/${code}/`,
  image: `/images/products/${tiles[i % tiles.length]}.webp`,
  alt: 'ONYX CRYSTALS jewellery on Instagram',
}))
