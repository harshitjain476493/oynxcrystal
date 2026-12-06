import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { GemMark } from '../components/icons/BrandIcons'
import { categories } from '../data/categories'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" noindex />
      <div className="container-luxe flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <GemMark size={40} className="text-gold" />
        <p className="eyebrow mt-8">Error 404</p>
        <h1 className="display mt-4 text-[48px] sm:text-[72px]">This piece has wandered off.</h1>
        <p className="mt-4 max-w-md text-[15.5px] text-muted">The page you’re looking for doesn’t exist or may have moved. Let’s find you something beautiful instead.</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn-primary">Back to home</Link>
          <Link to="/shop" className="btn-outline">Shop all</Link>
        </div>
        <ul className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-3 text-[12px] uppercase tracking-[0.18em] text-charcoal">
          {categories.map((c) => (
            <li key={c.slug}><Link className="link-underline" to={`/collections/${c.slug}`}>{c.name}</Link></li>
          ))}
        </ul>
      </div>
    </>
  )
}
