import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import ProductImage from './ProductImage'
import { useLockBody, useEscape } from '../../hooks/useLockBody'
import { cn } from '../../utils/cn'
import { asset } from '../../utils/asset'

/**
 * Product gallery: thumbnails, swipeable main image, hover zoom (desktop)
 * and a full-screen lightbox (tap/click to open).
 */
export default function ProductGallery({ images, name }) {
  const [index, setIndex] = useState(0)
  const [zoom, setZoom] = useState({ active: false, x: 50, y: 50 })
  const [lightbox, setLightbox] = useState(false)
  const touch = useRef(null)
  const n = images.length

  const go = useCallback((dir) => setIndex((i) => (i + dir + n) % n), [n])

  useEffect(() => setIndex(0), [images])
  useLockBody(lightbox)
  useEscape(lightbox, () => setLightbox(false))

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox, go])

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    setZoom({ active: true, x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
  }
  const onTouchStart = (e) => (touch.current = e.touches[0].clientX)
  const onTouchEnd = (e) => {
    if (touch.current == null) return
    const dx = e.changedTouches[0].clientX - touch.current
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
    touch.current = null
  }

  return (
    <div className="flex flex-col-reverse gap-3 lg:flex-row lg:gap-4">
      {/* Thumbnails */}
      {n > 1 && (
        <div className="no-scrollbar flex gap-2.5 overflow-x-auto lg:w-[84px] lg:shrink-0 lg:flex-col lg:overflow-visible">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show image ${i + 1} of ${n}`}
              aria-current={i === index}
              className={cn(
                'relative w-[68px] shrink-0 border transition lg:w-full',
                i === index ? 'border-ink' : 'border-transparent opacity-70 hover:opacity-100',
              )}
            >
              <ProductImage src={src} alt="" className="aspect-square" />
            </button>
          ))}
        </div>
      )}

      {/* Main image */}
      <div className="relative flex-1">
        <div
          className="relative aspect-square cursor-zoom-in overflow-hidden bg-cream"
          onMouseMove={onMove}
          onMouseLeave={() => setZoom((z) => ({ ...z, active: false }))}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onClick={() => setLightbox(true)}
          role="button"
          tabIndex={0}
          aria-label={`Enlarge image of ${name}`}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setLightbox(true))}
        >
          <AnimatePresence initial={false} mode="popLayout">
            <m.div
              key={images[index]}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="absolute inset-0"
            >
              <ProductImage
                src={images[index]}
                alt={`${name} — image ${index + 1}`}
                eager={index === 0}
                className="h-full w-full"
                imgClassName="transition-transform duration-300 ease-out"
                style={{
                  transformOrigin: `${zoom.x}% ${zoom.y}%`,
                  transform: zoom.active ? 'scale(1.9)' : 'scale(1)',
                }}
              />
            </m.div>
          </AnimatePresence>
          <span className="pointer-events-none absolute right-3 bottom-3 grid h-9 w-9 place-items-center rounded-full bg-ivory/85 text-ink">
            <Expand size={15} strokeWidth={1.5} />
          </span>
        </div>

        {n > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute top-1/2 left-3 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-ivory/85 text-ink transition hover:bg-ivory"
            >
              <ChevronLeft size={17} strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute top-1/2 right-3 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-ivory/85 text-ink transition hover:bg-ivory"
            >
              <ChevronRight size={17} strokeWidth={1.5} />
            </button>
            <div className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5 lg:hidden">
              {images.map((src, i) => (
                <span key={src} className={cn('h-1 rounded-full transition-all', i === index ? 'w-5 bg-ink' : 'w-1.5 bg-ink/30')} />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={`${name} images`}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ivory"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <img src={asset(images[index])} alt={`${name} — image ${index + 1}`} className="max-h-[88vh] max-w-[94vw] object-contain" />
            <button type="button" onClick={() => setLightbox(false)} aria-label="Close" className="absolute top-4 right-4 grid h-12 w-12 place-items-center text-ink">
              <X size={24} strokeWidth={1.3} />
            </button>
            {n > 1 && (
              <>
                <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="absolute left-2 grid h-12 w-12 place-items-center text-ink sm:left-6">
                  <ChevronLeft size={28} strokeWidth={1.2} />
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next image" className="absolute right-2 grid h-12 w-12 place-items-center text-ink sm:right-6">
                  <ChevronRight size={28} strokeWidth={1.2} />
                </button>
                <p className="absolute bottom-6 text-[12px] tracking-[0.2em] text-subtle tabular-nums">
                  {index + 1} / {n}
                </p>
              </>
            )}
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}
