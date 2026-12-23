import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AccentProvider from '@/components/AccentProvider'
import { getContent } from '@/cms/store'

export const dynamic = 'force-dynamic'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const { site } = getContent()
  return (
    <>
      <AccentProvider />
      <Navbar logoMark={site.logoMark} logoName={site.logoName} logoSub={site.logoSub} cta={site.ctaLabel} />
      <main>{children}</main>
      <Footer />
      {site.whatsapp && (
        <a className="wa-float" href={`https://wa.me/${site.whatsapp.replace(/[^\d]/g, '')}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
          <i className="ti ti-brand-whatsapp" />
        </a>
      )}
    </>
  )
}
