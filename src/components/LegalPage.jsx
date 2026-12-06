import Seo from './Seo'
import PageHeader from './PageHeader'

export default function LegalPage({ title, description, path, updated, children }) {
  return (
    <>
      <Seo title={title} description={description} path={path} />
      <PageHeader title={title} crumbs={[{ label: 'Home', to: '/' }, { label: title }]} intro={updated ? `Last updated ${updated}` : undefined} />
      <div className="container-luxe py-14 lg:py-20">
        <article className="prose-luxe mx-auto max-w-3xl">{children}</article>
      </div>
    </>
  )
}
