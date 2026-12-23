import type { Metadata } from 'next'
import PageHeader from '@/components/PageHeader'
import ContactForm from '@/components/ContactForm'
import { getContent } from '@/cms/store'

export function generateMetadata(): Metadata {
  const { contact: c } = getContent()
  return { title: 'Contact Us', description: c.text.slice(0, 160) }
}

export default function Contact() {
  const { contact: c, site } = getContent()
  const info = [
    site.address && { icon: 'ti-map-pin', h: 'Address', v: site.address, sub: site.addressNote },
    site.phone && { icon: 'ti-phone', h: 'Call Us', v: site.phone, sub: site.hours, href: `tel:${site.phone.replace(/[^\d+]/g, '')}` },
    site.email && { icon: 'ti-mail', h: 'Email', v: site.email, sub: c.emailNote, href: `mailto:${site.email}` },
    site.whatsapp && { icon: 'ti-brand-whatsapp', h: 'WhatsApp', v: site.whatsapp, sub: 'Message us any time', href: `https://wa.me/${site.whatsapp.replace(/[^\d]/g, '')}` },
  ].filter(Boolean) as { icon: string; h: string; v: string; sub: string; href?: string }[]

  return (
    <>
      <PageHeader title="Contact Us" image={c.headerImage} />
      <section className="section dark">
        <div className="contact-grid">
          <div>
            <div className="s-eyebrow"><div className="s-line" /><span className="s-tag">{c.tag}</span></div>
            <div className="s-title" style={{ fontSize: 34 }}>{c.title}</div>
            <div className="s-sub" style={{ marginBottom: 32 }}>{c.text}</div>
            {info.map((x) => (
              <div className="contact-info-card" key={x.h}>
                <div className="ci-mark"><i className={'ti ' + x.icon} style={{ fontSize: 20 }} /></div>
                <div>
                  <div className="ci-h">{x.h}</div>
                  <div className="ci-v" style={{ wordBreak: 'break-word' }}>{x.href ? <a href={x.href}>{x.v}</a> : x.v}</div>
                  {x.sub && <div className="ci-sub">{x.sub}</div>}
                </div>
              </div>
            ))}
            {site.mapQuery && (
              <iframe className="map-frame" title={`Map: ${site.mapQuery}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`} />
            )}
          </div>
          <div className="form-card">
            <ContactForm projectTypes={c.projectTypes} success={c.success} email={site.email} />
          </div>
        </div>
      </section>
    </>
  )
}
