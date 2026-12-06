import { m, AnimatePresence } from 'framer-motion'
import ProductCard from './ProductCard'
import { cn } from '../../utils/cn'

export default function ProductGrid({ products, columns = 4, animate = true, className = '' }) {
  const cols = {
    3: 'lg:grid-cols-3',
    4: 'lg:grid-cols-4',
  }[columns]
  return (
    <div className={cn('grid grid-cols-2 gap-x-3.5 gap-y-10 sm:gap-x-6 sm:gap-y-14', cols, className)}>
      <AnimatePresence mode="popLayout" initial={false}>
        {products.map((p, i) => (
          <m.div
            key={p.id}
            layout={animate ? 'position' : false}
            initial={animate ? { opacity: 0, y: 16 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProductCard product={p} eager={i < 4} />
          </m.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
