import { Link } from 'react-router-dom'
import Logo from './Logo'
import { categories } from '../../data/categories'
import { SITE } from '../../config/site'
import { whatsappUrl } from '../../utils/whatsapp'
import { InstagramIcon, WhatsAppIcon } from '../icons/BrandIcons'

const help = [
  { to: '/faq', label: 'FAQ' },
  { to: '/shipping-returns', label: 'Shipping & Returns' },
  { to: '/contact', label: 'Contact Us' },
  { to: '/cart', label: 'Your Bag' },
  { to: '/wishlist', label: 'Wishlist' },
]
const company = [
  { to: '/about', label: 'Our Story' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms & Conditions' },
]

function Col({ title, children }) {
  return (
    <div>
      <h2 className="mb-5 font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-gold-light">{title}</h2>
      <ul className="space-y-3 text-[14px] text-ivory/75">{children}</ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="bg-ink text-ivory">
      <div className="container-luxe pt-16 pb-10 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo light />
            <p className="mt-6 text-[14.5px] leading-relaxed text-ivory/70">{SITE.description}</p>
            <div className="mt-7 flex gap-3">
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ONYX CRYSTALS on Instagram"
                className="grid h-11 w-11 place-items-center border border-ivory/20 text-ivory/80 transition hover:border-gold-light hover:text-gold-light"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with ONYX CRYSTALS on WhatsApp"
                className="grid h-11 w-11 place-items-center border border-ivory/20 text-ivory/80 transition hover:border-gold-light hover:text-gold-light"
              >
                <WhatsAppIcon size={18} />
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-3">
            <Col title="Shop">
              <li><Link className="link-underline hover:text-ivory" to="/shop">Shop All</Link></li>
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link className="link-underline hover:text-ivory" to={`/collections/${c.slug}`}>{c.name}</Link>
                </li>
              ))}
            </Col>
            <Col title="Help">
              {help.map((l) => (
                <li key={l.to}><Link className="link-underline hover:text-ivory" to={l.to}>{l.label}</Link></li>
              ))}
            </Col>
            <Col title="Company">
              {company.map((l) => (
                <li key={l.to}><Link className="link-underline hover:text-ivory" to={l.to}>{l.label}</Link></li>
              ))}
              <li className="pt-2">
                <a className="link-underline hover:text-ivory" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                  {SITE.whatsappDisplay}
                </a>
              </li>
            </Col>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/10 pt-8 pb-16 text-[12px] text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Orders are placed and confirmed on WhatsApp. No online payment is taken on this site.</p>
        </div>
      </div>
    </footer>
  )
}
