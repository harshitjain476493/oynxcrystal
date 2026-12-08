import { instagramPosts } from '../../data/instagram'
import { SITE } from '../../config/site'
import { InstagramIcon } from '../icons/BrandIcons'
import Reveal from '../ui/Reveal'
import { asset } from '../../utils/asset'

export default function InstagramGallery() {
  const posts = instagramPosts.slice(0, 6)
  return (
    <section className="py-20 lg:py-28">
      <div className="container-luxe">
        <Reveal className="mb-10 flex flex-col items-center text-center">
          <p className="eyebrow">On Instagram</p>
          <h2 className="display mt-4 text-[38px] sm:text-[48px]">
            <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold-dark">
              @{SITE.handle}
            </a>
          </h2>
          <p className="mt-3 max-w-md text-[15px] text-muted">New drops, styling ideas and gifting inspiration. Tap a post to see it on Instagram.</p>
        </Reveal>
        <div className="grid grid-cols-3 gap-1.5 sm:gap-3 lg:grid-cols-6">
          {posts.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.05}>
              <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`View Instagram post ${i + 1}`} className="group relative block overflow-hidden bg-cream">
                <img src={asset(p.image)} alt={p.alt} loading="lazy" className="aspect-square w-full object-cover transition-transform duration-1000 group-hover:scale-[1.06]" />
                <span className="absolute inset-0 grid place-items-center bg-ink/0 text-ivory opacity-0 transition duration-500 group-hover:bg-ink/35 group-hover:opacity-100">
                  <InstagramIcon size={24} />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
            <InstagramIcon size={16} /> Follow on Instagram
          </a>
        </div>
      </div>
    </section>
  )
}
