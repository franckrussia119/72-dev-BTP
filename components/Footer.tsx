import Link from 'next/link'
import { getContent } from '@/cms/store'

const SOCIAL: [string, string, string][] = [['facebook', 'ti-brand-facebook', 'Facebook'], ['linkedin', 'ti-brand-linkedin', 'LinkedIn'], ['instagram', 'ti-brand-instagram', 'Instagram'], ['youtube', 'ti-brand-youtube', 'YouTube']]

export default function Footer() {
  const { site, services } = getContent()
  const social = SOCIAL.filter(([k]) => (site.social as Record<string, string>)[k])
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
            <div className="logo-mark"><span>{site.logoMark}</span></div>
            <span className="logo-name">{site.logoName}</span>
          </div>
          <div className="ft-desc">{site.footerText}</div>
          {social.length > 0 && (
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              {social.map(([k, icon, label]) => (
                <a key={k} href={(site.social as Record<string, string>)[k]} target="_blank" rel="noopener noreferrer" aria-label={label} className="ft-social"><i className={`ti ${icon}`} /></a>
              ))}
            </div>
          )}
        </div>
        <div>
          <div className="ft-h">Services</div>
          {services.details.slice(0, 5).map((d) => <Link key={d.title} href="/services" className="ft-link">{d.title}</Link>)}
        </div>
        <div>
          <div className="ft-h">Company</div>
          <Link href="/about" className="ft-link">About Us</Link>
          <Link href="/portfolio" className="ft-link">Portfolio</Link>
          <Link href="/services" className="ft-link">Our Services</Link>
          <Link href="/contact" className="ft-link">Contact</Link>
        </div>
        <div>
          <div className="ft-h">Contact</div>
          {site.address && <span className="ft-link">{site.address}</span>}
          {site.phone && <a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`} className="ft-link">{site.phone}</a>}
          {site.email && <a href={`mailto:${site.email}`} className="ft-link" style={{ wordBreak: 'break-all' }}>{site.email}</a>}
          {site.hours && <span className="ft-link">{site.hours}</span>}
        </div>
      </div>
      <div className="footer-bottom">
        <span className="ft-copy">© {new Date().getFullYear()} {site.legalName}. All rights reserved.</span>
        {site.footerBadge && <span className="ft-badge">{site.footerBadge}</span>}
      </div>
    </footer>
  )
}
