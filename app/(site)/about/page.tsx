import Link from 'next/link'
import type { Metadata } from 'next'
import PageHeader from '@/components/PageHeader'
import Pic from '@/components/Pic'
import Cta from '@/components/Cta'
import { getContent } from '@/cms/store'

export function generateMetadata(): Metadata {
  const { about: a } = getContent()
  return { title: 'About Us', description: a.story[0]?.slice(0, 160) }
}

export default function About() {
  const { about: a } = getContent()
  return (
    <>
      <PageHeader title="About Us" image={a.headerImage} />

      <section className="section dark center">
        <div className="s-eyebrow"><div className="s-line" /><span className="s-tag">{a.storyTag}</span></div>
        <div className="s-title">{a.storyTitle}</div>
        {a.story.filter(Boolean).map((p, i) => <div key={i} className="s-sub" style={{ marginBottom: 20 }}>{p}</div>)}
      </section>

      <section className="section mid">
        <div className="two-col">
          <div>
            <div className="s-eyebrow"><div className="s-line" /><span className="s-tag">{a.whyTag}</span></div>
            <div className="s-title">{a.whyTitle}</div>
            <div className="s-sub">{a.whyText}</div>
            <div className="feature-list">
              {a.whyPoints.filter(Boolean).map((p, i) => (
                <div className="feature-item on-dark" key={i}><div className="f-tick"><i className="ti ti-check" /></div>{p}</div>
              ))}
            </div>
          </div>
          {a.grid.length > 0 && (
            <div className="about-grid">
              {a.grid.map((g, i) => (
                <div className="b" style={{ height: 220 }} key={i}>
                  <Pic img={g.image} alt={g.title} />
                  <div className="b-ov" style={{ background: 'linear-gradient(to top, rgba(8,15,30,0.9), transparent 65%)' }} />
                  <div className="b-label">
                    <span className="b-cat">{g.tag}</span>
                    <span className="b-name">{g.title}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section dark">
        <div className="s-eyebrow"><div className="s-line" /><span className="s-tag">{a.valuesTag}</span></div>
        <div className="s-title">{a.valuesTitle}</div>
        <div className="two-col top" style={{ marginTop: 40 }}>
          <div className="img-wrap">
            <Pic img={a.missionImage} style={{ height: 460 }} />
          </div>
          <div>
            {a.mission && (
              <>
                <h3 style={{ color: 'var(--accent)', fontSize: 20, fontWeight: 500, marginBottom: 12 }}>Our Mission</h3>
                <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.85, fontSize: 15, marginBottom: 34 }}>{a.mission}</p>
              </>
            )}
            {a.values.length > 0 && <h3 style={{ color: 'white', fontSize: 20, fontWeight: 500, marginBottom: 18 }}>Core Values</h3>}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {a.values.map((v, i) => (
                <div key={i} style={{ padding: '14px 0', borderBottom: '0.5px solid rgba(255,255,255,0.08)' }}>
                  <span style={{ color: 'var(--accent)', fontWeight: 600, fontSize: 14 }}>{v.title}</span>
                  <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: 14 }}> — {v.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Cta cta={a.cta} primary={['/contact', 'Request a Consultation']} secondary={['/services', 'Explore Services']} />
    </>
  )
}
