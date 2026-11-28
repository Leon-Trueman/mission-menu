import { useState } from 'react'
import { comms, menu, profile } from '@/data/content'
import { sfx } from '@/lib/sfx'
import { ScreenFrame } from '../ScreenFrame'

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for iframes without clipboard permission.
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    let ok = false
    try {
      ok = document.execCommand('copy')
    } catch {
      ok = false
    }
    ta.remove()
    return ok
  }
}

export function CommsScreen({ onBack }: { onBack: () => void }) {
  const meta = menu[3]
  const [status, setStatus] = useState('')

  const onCopy = async () => {
    const ok = await copyText(profile.email)
    if (ok) sfx.confirm()
    setStatus(ok ? comms.copied : comms.copyFailed)
    window.setTimeout(() => setStatus(''), 2500)
  }

  return (
    <ScreenFrame index={3} title={meta.label} operator={comms.operator} onBack={onBack}>
      <ul className="max-w-3xl space-y-3">
        {comms.channels.map((c, i) => (
          <li
            key={c.id}
            className="flex flex-col gap-3 border border-line bg-ink-2 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0">
              <p className="label">
                <span className="text-red-bright">CH-{String(i + 1).padStart(2, '0')}</span> · {c.label}
              </p>
              <p className="mt-1 break-all font-mono text-sm font-bold text-paper sm:text-base">{c.value}</p>
            </div>
            <div className="flex shrink-0 gap-2">
              {c.id === 'email' && (
                <button type="button" onClick={onCopy} className="btn-ghost">
                  {comms.copy}
                </button>
              )}
              <a
                href={c.href}
                className="btn"
                {...(c.id === 'email' ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
              >
                Open <span aria-hidden="true">↗</span>
                <span className="sr-only">
                  {c.label}
                  {c.id === 'email' ? '' : ' (opens in a new tab)'}
                </span>
              </a>
            </div>
          </li>
        ))}
      </ul>
      <p role="status" aria-live="polite" className="mt-4 min-h-[1.5rem] font-mono text-sm text-red-bright">
        {status}
      </p>
    </ScreenFrame>
  )
}
