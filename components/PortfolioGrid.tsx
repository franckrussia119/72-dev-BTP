'use client'
import { useState } from 'react'
import Pic from './Pic'
import type { Img } from '@/cms/types'

type Project = { image: Img; category: string; name: string; desc: string }

export default function PortfolioGrid({ projects }: { projects: Project[] }) {
  const cats = Array.from(new Set(projects.map((p) => p.category.trim()).filter(Boolean)))
  const [filter, setFilter] = useState('All')
  const shown = filter === 'All' ? projects : projects.filter((p) => p.category.trim() === filter)
  return (
    <>
      {cats.length > 1 && (
        <div className="filter-tabs" role="group" aria-label="Filter projects">
          {['All', ...cats].map((t) => (
            <button key={t} className={'filter-tab' + (filter === t ? ' active' : '')} aria-pressed={filter === t} onClick={() => setFilter(t)}>{t}</button>
          ))}
        </div>
      )}
      <div className="portfolio-grid">
        {shown.map((p, i) => (
          <div className={'pf' + (i % 5 === 0 ? ' wide' : '')} key={p.name + i}>
            <Pic img={p.image} alt={p.name} />
            <div className="pf-ov" />
            <div className="pf-label">
              <span className="pf-cat">{p.category}</span>
              <span className="pf-name">{p.name}</span>
              {p.desc && <span className="pf-desc">{p.desc}</span>}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
