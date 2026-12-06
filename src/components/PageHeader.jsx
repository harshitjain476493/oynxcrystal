import Breadcrumbs from './Breadcrumbs'

export default function PageHeader({ eyebrow, title, intro, crumbs, children }) {
  return (
    <div className="border-b border-line bg-porcelain">
      <div className="container-luxe py-10 lg:py-16">
        {crumbs && <Breadcrumbs items={crumbs} />}
        {eyebrow && <p className="eyebrow mt-6">{eyebrow}</p>}
        <h1 className="display mt-4 text-[44px] sm:text-[60px] lg:text-[72px]">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-muted">{intro}</p>}
        {children}
      </div>
    </div>
  )
}
