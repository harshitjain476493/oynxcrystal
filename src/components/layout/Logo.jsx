import { Link } from 'react-router-dom'
import { GemMark } from '../icons/BrandIcons'
import { cn } from '../../utils/cn'

export default function Logo({ className = '', light = false, onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="ONYX CRYSTALS — home"
      className={cn('group inline-flex items-center gap-2.5', light ? 'text-ivory' : 'text-ink', className)}
    >
      <GemMark size={26} className={cn('transition-colors duration-500', light ? 'text-gold-light' : 'text-gold')} />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[23px] font-semibold tracking-[0.24em]">ONYX</span>
        <span className="mt-1 text-[8.5px] font-medium tracking-[0.62em] opacity-80">CRYSTALS</span>
      </span>
    </Link>
  )
}
