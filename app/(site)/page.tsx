import Link from 'next/link'
import HeroSlider from '@/components/HeroSlider'
import Pic from '@/components/Pic'
import Cta from '@/components/Cta'
import { getContent } from '@/cms/store'

const initials = (n: string) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()

export default function Home() {
  const c = getContent()
  const h = c.home
  return (
    <>
      <HeroSlider slides={h.slides} button={h.slideButton} />

      {h.stats.length > 0 && (
        <div className="stats-wrap">
          <div className="stats">
            {h.stats.map((s, i) => (
              <div className="stat-cell" key={i}>
                <div className="stat-n">{s.value}</div>
                <div className="stat-l">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {h.services.length > 0 && (
        <section className="section dark" style={{ paddingTop: h.stats.length ? 40 : undefined }}>
          <div className="s-eyebrow"><div className="s-line" /><span className="s-tag">{h.servicesTag}</span></div>
          <div className="s-title">{h.servicesTitle}</div>
          <div className="s-sub">{h.servicesText}</div>
          <div className="services-grid">
            {h.services.map((s, i) => (
              <Link href="/services" className="svc" key={i}>
                <Pic img={s.image} alt={s.name} />
                <div className="svc-ov" />
                <div className="svc-arrow"><i className="ti ti-arrow-up-right" /></div>
                <div className="svc-body">
                  <div className="svc-num">{String(i + 1).padStart(2, '0')}</div>
                  <div className="svc-name">{s.name}</div>
                  <div className="svc-desc">{s.desc}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="section light">
        <div className="two-col">
          <div className="img-wrap">
            <Pic img={h.about.image} />
            {(h.about.badgeValue || h.about.badgeLabel) && (
              <div className="img-badge">
                <div className="img-badge-l" style={{ marginTop: 0, marginBottom: 6 }}>{h.about.badgeLabel}</div>
                <div className="img-badge-n">{h.about.badgeValue}</div>
              </div>
            )}
          </div>
          <div>
            <div className="s-eyebrow"><div className="s-line" /><span className="s-tag">{h.about.tag}</span></div>
            <div className="s-title">{h.about.title}</div>
            <div className="s-sub">{h.about.text}</div>
            <div className="feature-list">
              {h.about.features.map((f, i) => (
                <div className="feature-item" key={i}><div className="f-tick"><i className="ti ti-check" /></div>{f}</div>
              ))}
            </div>
            <Link href="/about" className="learn-more"><div className="lm-line" />Learn Our Story</Link>
          </div>
        </div>
      </section>

      {c.projects.length > 0 && (
        <section className="section dark">
          <div className="s-eyebrow"><div className="s-line" /><span className="s-tag">{h.projectsTag}</span></div>
          <div className="s-title">{h.projectsTitle}</div>
          <div className="bento" style={{ marginTop: 52 }}>
            {c.projects.slice(0, 5).map((p, i) => (
              <Link href="/portfolio" className={'b' + (i === 0 ? ' tall' : '')} key={i}>
                <Pic img={p.image} alt={p.name} />
                <div className="b-ov" />
                <div className="b-tag">View Project</div>
                <div className="b-label">
                  <span className="b-cat">{p.category}</span>
                  <span className="b-name">{p.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {h.process.length > 0 && (
        <section className="section mid">
          <div className="s-eyebrow"><div className="s-line" /><span className="s-tag">{h.processTag}</span></div>
          <div className="s-title">{h.processTitle}</div>
          <div className="process-row">
            {h.process.map((p, i) => (
              <div className="proc" key={i}>
                <div className="proc-num">{String(i + 1).padStart(2, '0')}</div>
                <div className="proc-title">{p.title}</div>
                <div className="proc-sub">{p.desc}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {h.why.length > 0 && (
        <section className="section dark">
          <div className="s-eyebrow"><div className="s-line" /><span className="s-tag">{h.whyTag}</span></div>
          <div className="s-title">{h.whyTitle}</div>
          <div className="why-grid">
            {h.why.map((w, i) => (
              <div className="why-card" key={i}>
                <div className="why-num">{String(i + 1).padStart(2, '0')}</div>
                <div className="why-title">{w.title}</div>
                <div className="why-desc">{w.desc}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {h.testimonials.filter((t) => t.text).length > 0 && (
        <section className="section dark" style={{ paddingTop: 0 }}>
          <div className="s-eyebrow"><div className="s-line" /><span className="s-tag">Client Reviews</span></div>
          <div className="s-title">{h.testimonialsTitle}</div>
          <div className="testimonial-strip">
            {h.testimonials.filter((t) => t.text).map((t, i) => (
              <div className="testi" key={i}>
                <div className="quote-mark">&ldquo;</div>
                <div className="testi-text">{t.text}</div>
                <div className="testi-author">
                  <div className="testi-av">{initials(t.name)}</div>
                  <div>
                    <div className="testi-name">{t.name}</div>
                    <div className="testi-role">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <Cta cta={h.cta} primary={['/contact', 'Get a Free Quote']} secondary={['/portfolio', 'View All Projects']} />

      {h.partners.filter(Boolean).length > 0 && (
        <section className="section dark center" style={{ paddingTop: 0 }}>
          <div className="s-eyebrow"><div className="s-line" /><span className="s-tag">Trusted By</span></div>
          <div className="s-title" style={{ fontSize: 28, marginBottom: 40 }}>{h.partnersTitle}</div>
          <div className="partners">
            {h.partners.filter(Boolean).map((p, i) => <span className="partner-name" key={i}>{p}</span>)}
          </div>
        </section>
      )}
    </>
  )
}
