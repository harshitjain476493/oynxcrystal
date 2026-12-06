import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'
import { Heart, Menu, Search, ShoppingBag, X, ArrowRight } from 'lucide-react'
import Logo from './Logo'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { useUI } from '../../context/UIContext'
import { categories } from '../../data/categories'
import { useLockBody, useEscape } from '../../hooks/useLockBody'
import { InstagramIcon, WhatsAppIcon } from '../icons/BrandIcons'
import { SITE } from '../../config/site'
import { whatsappUrl } from '../../utils/whatsapp'
import { cn } from '../../utils/cn'

const primaryLinks = [
  { to: '/shop', label: 'Shop All' },
  { to: '/collections/necklaces', label: 'Necklaces' },
  { to: '/collections/earrings', label: 'Earrings' },
  { to: '/collections/bracelets', label: 'Bracelets' },
  { to: '/collections/gift-hampers', label: 'Gifting' },
]

function CountBadge({ count }) {
  return (
    <AnimatePresence>
      {count > 0 && (
        <m.span
          key={count}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0 }}
          className="absolute -top-0.5 -right-0.5 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-gold px-1 text-[10px] font-medium leading-none text-ivory"
        >
          {count > 99 ? '99+' : count}
        </m.span>
      )}
    </AnimatePresence>
  )
}

export default function Navbar() {
  const { count } = useCart()
  const { count: wishCount } = useWishlist()
  const { openCart, setSearchOpen } = useUI()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [location.pathname, location.search])
  useLockBody(menuOpen)
  useEscape(menuOpen, () => setMenuOpen(false))

  const isActive = (to) => location.pathname === to

  const iconBtn = 'relative grid h-11 w-11 place-items-center text-ink transition-colors hover:text-gold-dark'

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-500',
          scrolled ? 'border-line bg-ivory/90 shadow-[0_1px_0_rgb(31_27_24/0.02)] backdrop-blur-md' : 'border-transparent bg-ivory',
        )}
      >
        <div className="container-luxe grid h-[68px] grid-cols-[1fr_auto_1fr] items-center lg:h-[84px]">
          {/* Left */}
          <div className="flex items-center gap-1">
            <button type="button" className={cn(iconBtn, '-ml-3 lg:hidden')} aria-label="Open menu" onClick={() => setMenuOpen(true)}>
              <Menu size={21} strokeWidth={1.4} />
            </button>
            <button type="button" className={cn(iconBtn, 'lg:hidden')} aria-label="Search products" onClick={() => setSearchOpen(true)}>
              <Search size={19} strokeWidth={1.4} />
            </button>
            <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
              {primaryLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className={cn(
                    'link-underline text-[11.5px] font-medium uppercase tracking-[0.2em] transition-colors',
                    isActive(l.to) ? 'text-gold-dark after:scale-x-100' : 'text-charcoal hover:text-ink',
                  )}
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Centre */}
          <Logo />

          {/* Right */}
          <div className="flex items-center justify-end gap-0.5 sm:gap-1">
            <NavLink
              to="/about"
              className="mr-5 hidden text-[11.5px] font-medium uppercase tracking-[0.2em] text-charcoal transition-colors link-underline hover:text-ink xl:inline-block"
            >
              Our Story
            </NavLink>
            <button type="button" className={cn(iconBtn, 'hidden lg:grid')} aria-label="Search products" onClick={() => setSearchOpen(true)}>
              <Search size={19} strokeWidth={1.4} />
            </button>
            <Link to="/wishlist" className={iconBtn} aria-label={`Wishlist, ${wishCount} items`}>
              <Heart size={19} strokeWidth={1.4} />
              <CountBadge count={wishCount} />
            </Link>
            <button type="button" className={cn(iconBtn, '-mr-3 sm:mr-0')} aria-label={`Open bag, ${count} items`} onClick={openCart}>
              <ShoppingBag size={19} strokeWidth={1.4} />
              <CountBadge count={count} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <m.div className="fixed inset-0 z-[70] lg:hidden" initial="closed" animate="open" exit="closed">
            <m.div
              variants={{ open: { opacity: 1 }, closed: { opacity: 0 } }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
              onClick={() => setMenuOpen(false)}
            />
            <m.aside
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              variants={{ open: { x: 0 }, closed: { x: '-100%' } }}
              transition={{ type: 'tween', ease: [0.22, 1, 0.36, 1], duration: 0.45 }}
              className="absolute inset-y-0 left-0 flex w-[88%] max-w-[400px] flex-col bg-ivory"
            >
              <div className="flex h-[68px] items-center justify-between border-b border-line px-5">
                <Logo onClick={() => setMenuOpen(false)} />
                <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} className="-mr-2 grid h-11 w-11 place-items-center">
                  <X size={21} strokeWidth={1.4} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-6">
                <p className="eyebrow mb-4">Shop</p>
                <ul className="space-y-1">
                  <li>
                    <Link to="/shop" className="flex items-center justify-between py-3 font-serif text-[26px] leading-none">
                      Shop All <ArrowRight size={16} strokeWidth={1.3} className="text-gold" />
                    </Link>
                  </li>
                  {categories.map((c) => (
                    <li key={c.slug}>
                      <Link to={`/collections/${c.slug}`} className="flex items-center justify-between py-3 font-serif text-[26px] leading-none">
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="hairline my-6" />
                <ul className="grid grid-cols-2 gap-y-3 text-[13px] uppercase tracking-[0.16em] text-charcoal">
                  <li><Link to="/about" className="py-2 inline-block">Our Story</Link></li>
                  <li><Link to="/contact" className="py-2 inline-block">Contact</Link></li>
                  <li><Link to="/faq" className="py-2 inline-block">FAQ</Link></li>
                  <li><Link to="/shipping-returns" className="py-2 inline-block">Shipping</Link></li>
                  <li><Link to="/wishlist" className="py-2 inline-block">Wishlist</Link></li>
                  <li><Link to="/cart" className="py-2 inline-block">Bag</Link></li>
                </ul>
              </div>
              <div className="pb-safe border-t border-line bg-porcelain px-5 pt-5">
                <a href={whatsappUrl(`Hello ${SITE.name}! I have a question.`)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full">
                  <WhatsAppIcon size={17} /> Chat on WhatsApp
                </a>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex min-h-11 items-center justify-center gap-2 text-[12px] uppercase tracking-[0.18em] text-charcoal"
                >
                  <InstagramIcon size={16} /> @{SITE.handle}
                </a>
              </div>
            </m.aside>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
