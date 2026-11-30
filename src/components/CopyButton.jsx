import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

export default function CopyButton({ text, label }) {
  const [done, setDone] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      try { document.execCommand('copy') } catch { /* ignore */ }
      ta.remove()
    }
    setDone(true)
    setTimeout(() => setDone(false), 1800)
  }
  return (
    <button type="button" onClick={copy} className="inline-flex items-center gap-2 rounded border border-white/20 px-3 py-2 font-label text-sm font-bold uppercase tracking-[0.12em] text-cream hover:border-gold-400 hover:text-gold-400">
      {done ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      <span>{done ? 'Copied' : 'Copy'}</span>
      <span className="sr-only">{label}</span>
      <span className="sr-only" role="status">{done ? `${label} copied` : ''}</span>
    </button>
  )
}
