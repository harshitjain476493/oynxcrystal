import Seo from '../components/Seo'
import Hero from '../components/home/Hero'
import Collections from '../components/home/Collections'
import ProductCarousel from '../components/home/ProductCarousel'
import NewArrivals from '../components/home/NewArrivals'
import BrandStory from '../components/home/BrandStory'
import WhyChoose from '../components/home/WhyChoose'
import Editorial from '../components/home/Editorial'
import InstagramGallery from '../components/home/InstagramGallery'
import Testimonials from '../components/home/Testimonials'
import WhatsAppCommunity from '../components/home/WhatsAppCommunity'
import SectionHeading from '../components/ui/SectionHeading'
import ProductGrid from '../components/product/ProductGrid'
import { bestsellerProducts, featuredProducts } from '../data/products'

export default function Home() {
  const featured = featuredProducts().slice(0, 4)
  const bestsellers = bestsellerProducts()
  return (
    <>
      <Seo path="/" />
      <Hero />
      <Collections />

      <section className="pb-20 lg:pb-28">
        <div className="container-luxe">
          <SectionHeading eyebrow="Curated for you" title="Featured pieces" link={{ to: '/shop?sort=featured', label: 'Shop featured' }} />
          <ProductGrid products={featured} animate={false} />
        </div>
      </section>

      <NewArrivals />

      <section className="py-20 lg:py-28">
        <div className="container-luxe">
          <SectionHeading eyebrow="Most loved" title="Bestsellers" link={{ to: '/shop?sort=popular', label: 'Shop bestsellers' }} />
          <ProductCarousel products={bestsellers} label="Bestselling products" />
        </div>
      </section>

      <BrandStory />
      <WhyChoose />
      <Editorial />
      <Testimonials />
      <InstagramGallery />
      <WhatsAppCommunity />
    </>
  )
}
