import { SITE } from '../config/site'

/**
 * Per-page SEO. React 19 hoists <title>, <meta> and <link> into <head>.
 */
export default function Seo({ title, description, path = '', image, type = 'website', noindex = false }) {
  const fullTitle = title ? `${title} | ${SITE.name}` : `${SITE.name} | Crystal Jewellery for Timeless Beauty`
  const desc = description || SITE.description
  const url = `${SITE.url}${path}`
  const img = image ? `${SITE.url}${image}` : `${SITE.url}/og-image.jpg`
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={img} />
      {noindex && <meta name="robots" content="noindex" />}
    </>
  )
}
