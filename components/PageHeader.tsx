import Link from 'next/link'
import type { Img } from '@/cms/types'

export default function PageHeader({ title, image }: { title: string; image?: Img }) {
  return (
    <div className="page-header">
      {image?.src && <div className="page-header-bg" style={{ backgroundImage: `url(${image.src})`, backgroundPosition: image.pos || 'center' }} />}
      <div className="page-header-overlay" />
      <div className="page-header-content">
        <div className="teal-bar" />
        <div>
          <h1 className="ph-title">{title}</h1>
          <div className="breadcrumb"><Link href="/">Home</Link> &nbsp;/&nbsp; {title}</div>
        </div>
      </div>
    </div>
  )
}
