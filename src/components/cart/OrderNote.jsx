import { WhatsAppIcon } from '../icons/BrandIcons'

/** Reusable explanation of the WhatsApp ordering process. */
export default function OrderNote({ className = '' }) {
  return (
    <div className={`flex gap-3 border border-line bg-porcelain p-4 text-[13px] leading-relaxed text-muted ${className}`}>
      <WhatsAppIcon size={18} className="mt-0.5 shrink-0 text-[#1f5f46]" />
      <p>
        No payment is taken on this website. You will send your order to us on WhatsApp, and we will confirm availability,
        shipping charges and payment details there.
      </p>
    </div>
  )
}
