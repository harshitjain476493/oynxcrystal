import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[11.5px] uppercase tracking-[0.16em] text-subtle">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li key={item.label} className="flex items-center gap-1.5">
              {item.to && !last ? (
                <Link to={item.to} className="transition-colors hover:text-ink">{item.label}</Link>
              ) : (
                <span aria-current={last ? 'page' : undefined} className={last ? 'text-charcoal line-clamp-1' : ''}>{item.label}</span>
              )}
              {!last && <ChevronRight size={12} strokeWidth={1.4} aria-hidden="true" />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
