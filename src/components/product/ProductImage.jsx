import { useState } from 'react'
import { cn } from '../../utils/cn'
import { asset } from '../../utils/asset'

/** Lazy-loaded image with a soft skeleton while it loads. */
export default function ProductImage({ src, alt, className = '', imgClassName = '', eager = false, sizes, ...rest }) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  return (
    <div className={cn('relative overflow-hidden bg-cream', className)}>
      {!loaded && !failed && <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-cream to-sand/60" aria-hidden="true" />}
      {failed ? (
        <div className="absolute inset-0 grid place-items-center p-4 text-center text-[11px] uppercase tracking-[0.18em] text-subtle">{alt}</div>
      ) : (
        <img
          src={asset(src)}
          alt={alt}
          width="1100"
          height="1100"
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          decoding="async"
          sizes={sizes}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn('h-full w-full object-cover transition-opacity duration-700', loaded ? 'opacity-100' : 'opacity-0', imgClassName)}
          {...rest}
        />
      )}
    </div>
  )
}
