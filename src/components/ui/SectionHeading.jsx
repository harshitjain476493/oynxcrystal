import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import { cn } from '../../utils/cn'

export default function SectionHeading({ eyebrow, title, intro, link, align = 'left', className = '' }) {
  const center = align === 'center'
  return (
    <Reveal
      className={cn(
        'mb-10 flex flex-col gap-5 lg:mb-14',
        center ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between',
        className,
      )}
    >
      <div className={cn('max-w-2xl', center && 'mx-auto')}>
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h2 className="display text-[38px] sm:text-[48px] lg:text-[56px]">{title}</h2>
        {intro && <p className="mt-4 text-[15.5px] leading-relaxed text-muted">{intro}</p>}
      </div>
      {link && (
        <Link
          to={link.to}
          className="group inline-flex shrink-0 items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.2em] text-ink"
        >
          <span className="link-underline">{link.label}</span>
          <ArrowRight size={14} strokeWidth={1.4} className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      )}
    </Reveal>
  )
}
