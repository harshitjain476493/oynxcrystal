import { useLocation } from 'react-router-dom'
import { m } from 'framer-motion'
import { WhatsAppIcon } from './icons/BrandIcons'
import { SITE } from '../config/site'
import { whatsappUrl } from '../utils/whatsapp'
import { cn } from '../utils/cn'

/** Floating WhatsApp contact button shown on every page. */
export default function WhatsAppButton() {
  const { pathname } = useLocation()
  // Product pages have a sticky add-to-bag bar on mobile; lift the button above it.
  const raised = pathname.startsWith('/product/')
  // On checkout, the main CTA already opens WhatsApp.
  if (pathname === '/checkout' || pathname === '/order-sent') return null

  return (
    <m.a
      href={whatsappUrl(`Hello ${SITE.name}! I'd like some help choosing a piece.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.8, duration: 0.4 }}
      className={cn(
        'group fixed right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#1f5f46] text-ivory shadow-lift transition-[bottom,background-color] duration-300 hover:bg-[#174a36] sm:right-6',
        // Sits above the hosting badge Netlify places in the bottom-right corner.
        raised ? 'bottom-[156px] lg:bottom-[92px]' : 'bottom-[84px] sm:bottom-[92px]',
      )}
    >
      <WhatsAppIcon size={24} />
    </m.a>
  )
}
