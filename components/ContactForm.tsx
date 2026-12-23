'use client'
import { useState } from 'react'
import { sendForm } from '@/cms/client'

export default function ContactForm({ projectTypes, success, email }: { projectTypes: string[]; success: string; email: string }) {
  const empty = { name: '', company: '', email: '', phone: '', projectType: '', message: '' }
  const [form, setForm] = useState(empty)
  const [consent, setConsent] = useState(false)
  const [hp, setHp] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [error, setError] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending'); setError('')
    const r = await sendForm('contact', form, hp)
    if (r.ok) { setStatus('sent'); setForm(empty) } else { setStatus('error'); setError(r.message) }
  }
  const upd = (k: keyof typeof empty, v: string) => setForm((f) => ({ ...f, [k]: v }))

  if (status === 'sent') return <div className="form-success" role="status">{success}</div>
  return (
    <form onSubmit={submit}>
      <div style={{ position: 'absolute', left: '-9999px' }} aria-hidden>
        <label>Website<input tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} /></label>
      </div>
      <div className="form-row">
        <div className="field"><label htmlFor="cf-name">Name</label><input id="cf-name" type="text" required autoComplete="name" placeholder="Your full name" value={form.name} onChange={(e) => upd('name', e.target.value)} /></div>
        <div className="field"><label htmlFor="cf-company">Company</label><input id="cf-company" type="text" autoComplete="organization" placeholder="Company (optional)" value={form.company} onChange={(e) => upd('company', e.target.value)} /></div>
      </div>
      <div className="form-row">
        <div className="field"><label htmlFor="cf-email">Email</label><input id="cf-email" type="email" required autoComplete="email" placeholder="your@email.com" value={form.email} onChange={(e) => upd('email', e.target.value)} /></div>
        <div className="field"><label htmlFor="cf-phone">Phone</label><input id="cf-phone" type="tel" autoComplete="tel" placeholder="+237 ..." value={form.phone} onChange={(e) => upd('phone', e.target.value)} /></div>
      </div>
      {projectTypes.length > 0 && (
        <div className="field">
          <label htmlFor="cf-type">Project Type</label>
          <select id="cf-type" value={form.projectType} onChange={(e) => upd('projectType', e.target.value)}>
            <option value="">Select type</option>
            {projectTypes.filter(Boolean).map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
      )}
      <div className="field"><label htmlFor="cf-msg">Message</label><textarea id="cf-msg" required placeholder="Tell us about your project..." value={form.message} onChange={(e) => upd('message', e.target.value)} /></div>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 22 }}>
        <input type="checkbox" id="gdpr" required checked={consent} onChange={(e) => setConsent(e.target.checked)} style={{ marginTop: 3, accentColor: 'var(--accent)', width: 'auto' }} />
        <label htmlFor="gdpr" style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6, cursor: 'pointer' }}>I agree that this website stores my information so the team can reply to me.</label>
      </div>
      <button type="submit" className="form-submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Submit Request'}</button>
      {status === 'error' && <p role="alert" style={{ color: '#ff8a8a', fontSize: 13, marginTop: 14 }}>{error}{email && <> You can also email <a href={`mailto:${email}`} style={{ textDecoration: 'underline' }}>{email}</a>.</>}</p>}
    </form>
  )
}
