import type { Metadata } from 'next'
import PageHeader from '@/components/PageHeader'
import PortfolioGrid from '@/components/PortfolioGrid'
import Cta from '@/components/Cta'
import { getContent } from '@/cms/store'

export function generateMetadata(): Metadata {
  const { portfolio: p } = getContent()
  return { title: 'Portfolio', description: p.text.slice(0, 160) }
}

export default function Portfolio() {
  const { portfolio: p, projects } = getContent()
  return (
    <>
      <PageHeader title="Portfolio" image={p.headerImage} />
      <section className="section dark">
        <div className="s-eyebrow"><div className="s-line" /><span className="s-tag">{p.tag}</span></div>
        <div className="s-title">{p.title}</div>
        <div className="s-sub">{p.text}</div>
        <PortfolioGrid projects={projects} />
      </section>
      <Cta cta={p.cta} primary={['/contact', 'Start Your Project']} secondary={['/services', 'Our Services']} />
    </>
  )
}
