import Link from 'next/link'
import type { Metadata } from 'next'
import PageHeader from '@/components/PageHeader'
import Pic from '@/components/Pic'
import Cta from '@/components/Cta'
import { getContent } from '@/cms/store'

export function generateMetadata(): Metadata {
  const { services: s } = getContent()
  return { title: 'Services', description: s.introText.slice(0, 160) }
}

export default function Services() {
  const { services: s } = getContent()
  return (
    <>
      <PageHeader title="Services" image={s.headerImage} />

      <section className="section dark">
        <div className="two-col top">
          <div>
            <div className="s-eyebrow"><div className="s-line" /><span className="s-tag">{s.introTag}</span></div>
            <div className="s-title">{s.introTitle}</div>
            <div className="s-sub">{s.introText}</div>
            <Link href="/contact" className="btn-fill">Talk to an Expert</Link>
          </div>
          {s.trades.length > 0 && (
            <div className="icon-grid">
              {s.trades.map((g, i) => (
                <div className="icon-cell" key={i}>
                  <div className="icon-cell-mark"><i className={'ti ' + (/^ti-[a-z0-9-]+$/.test(g.icon) ? g.icon : 'ti-tool')} style={{ fontSize: 20 }} /></div>
                  <div className="icon-cell-label">{g.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {s.details.length > 0 && (
        <section className="section mid">
          {s.details.map((d, i) => {
            const flip = i % 2 === 1
            const textBlock = (
              <div>
                <div className="detail-label">{d.label}</div>
                <div className="detail-title">{d.title}</div>
                <p className="detail-desc">{d.desc}</p>
                <ul className="detail-list">
                  {d.points.filter(Boolean).map((l, j) => <li key={j}><span className="dot" />{l}</li>)}
                </ul>
              </div>
            )
            const imgBlock = (
              <div className={'detail-img' + (flip ? ' right' : '')}>
                <div className="accent-square" />
                <Pic img={d.image} alt={d.title} />
              </div>
            )
            return (
              <div className={'detail-row' + (flip ? ' rev' : '')} key={i}>
                {flip ? <>{textBlock}{imgBlock}</> : <>{imgBlock}{textBlock}</>}
              </div>
            )
          })}
        </section>
      )}

      <section className="section dark">
        <div className="two-col">
          <div>
            <div className="s-eyebrow"><div className="s-line" /><span className="s-tag">{s.whyTag}</span></div>
            <div className="s-title">{s.whyTitle}</div>
            <div className="s-sub">{s.whyText}</div>
            <Link href="/contact" className="btn-fill">Get Started</Link>
          </div>
          <div className="img-wrap"><Pic img={s.whyImage} /></div>
        </div>
      </section>

      <Cta cta={s.cta} primary={['/contact', 'Contact Us Now']} secondary={['/portfolio', 'See Our Work']} />
    </>
  )
}
