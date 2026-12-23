import Link from 'next/link'

export default function Cta({ cta, primary, secondary }: { cta: { title: string; highlight: string; text: string }; primary: [string, string]; secondary: [string, string] }) {
  if (!cta.title && !cta.highlight) return null
  return (
    <div className="cta-wrap">
      <div className="cta">
        <h2>{cta.title}{cta.title && cta.highlight && <br />}<span>{cta.highlight}</span></h2>
        {cta.text && <p>{cta.text}</p>}
        <div className="cta-btns">
          <Link href={primary[0]} className="cta-btn-fill">{primary[1]}</Link>
          <Link href={secondary[0]} className="cta-btn-outline">{secondary[1]}</Link>
        </div>
      </div>
    </div>
  )
}
