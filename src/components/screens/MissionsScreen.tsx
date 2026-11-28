import { useRef, useState } from 'react'
import { menu, missions, ui, type Mission } from '@/data/content'
import { sfx } from '@/lib/sfx'
import { ScreenFrame } from '../ScreenFrame'

function Dossier({ m }: { m: Mission }) {
  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-center gap-3">
        <span
          className={`inline-flex items-center gap-2 px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-wider ${
            m.statusLive ? 'bg-red text-paper' : 'bg-paper text-ink'
          }`}
        >
          {m.statusLive && <span className="size-2 rounded-full bg-paper" aria-hidden="true" />}
          {m.status}
        </span>
        <span className="label">{m.type}</span>
      </div>

      <dl className="grid grid-cols-1 gap-x-8 gap-y-3 border-y border-line py-4 sm:grid-cols-3">
        <div>
          <dt className="label">Period</dt>
          <dd className="mt-1 font-mono text-sm text-paper">{m.period}</dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="label">Role</dt>
          <dd className="mt-1 font-mono text-sm text-paper">{m.role}</dd>
        </div>
      </dl>

      <p className="max-w-3xl text-base leading-relaxed text-paper">{m.brief}</p>

      <section aria-labelledby={`${m.id}-stack`}>
        <h3 id={`${m.id}-stack`} className="label mb-2">
          Stack
        </h3>
        <ul className="flex flex-wrap gap-2">
          {m.stack.map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby={`${m.id}-obj`}>
        <h3 id={`${m.id}-obj`} className="label mb-2">
          Objectives
        </h3>
        <ul className="space-y-1.5">
          {m.objectives.map((o) => (
            <li key={o} className="flex gap-3 text-sm leading-relaxed text-paper">
              <span className="mt-[0.45rem] h-1.5 w-3 shrink-0 -skew-x-[30deg] bg-red" aria-hidden="true" />
              {o}
            </li>
          ))}
        </ul>
      </section>

      {m.part && (
        <section aria-labelledby={`${m.id}-part`}>
          <h3 id={`${m.id}-part`} className="label mb-2">
            {m.part.label}
          </h3>
          <ul className="grid gap-1.5 sm:grid-cols-2">
            {m.part.items.map((p) => (
              <li key={p} className="border-l-2 border-line pl-3 text-sm text-paper">
                {p}
              </li>
            ))}
          </ul>
        </section>
      )}

      {m.flow && (
        <section aria-labelledby={`${m.id}-flow`}>
          <h3 id={`${m.id}-flow`} className="label mb-3">
            {m.flow.label}
          </h3>
          <ol className="grid gap-3 sm:grid-cols-2">
            {m.flow.steps.map((s, i) => (
              <li key={s.name} className="min-w-0 border border-line bg-ink-2 p-3">
                <p className="font-mono text-xs font-bold text-red-bright">
                  {String(i + 1).padStart(2, '0')}
                  {i < m.flow!.steps.length - 1 && <span aria-hidden="true"> →</span>}
                </p>
                <p className="mt-1 break-words font-mono text-sm font-bold text-paper">{s.name}</p>
                <p className="mt-1 text-xs leading-snug text-mute">{s.note}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {m.rules && (
        <section aria-labelledby={`${m.id}-rules`}>
          <h3 id={`${m.id}-rules`} className="label mb-2">
            {m.rules.label}
          </h3>
          <ol className="flex flex-wrap gap-2">
            {m.rules.items.map((r, i) => (
              <li key={r} className="chip gap-2">
                <span className="text-red-bright">{i + 1}</span> {r}
              </li>
            ))}
          </ol>
        </section>
      )}

      <div className="flex flex-wrap gap-3 pt-2">
        {m.links.map((l) =>
          l.primary ? (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn">
              {l.label} <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              {l.label} <span aria-hidden="true">↗</span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ),
        )}
      </div>
    </div>
  )
}

export function MissionsScreen({ onBack }: { onBack: () => void }) {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const meta = menu[0]
  const m = missions[active]

  const go = (i: number) => {
    const next = (i + missions.length) % missions.length
    if (next !== active) sfx.select()
    setActive(next)
    tabs.current[next]?.focus()
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (['ArrowDown', 'ArrowRight'].includes(e.key)) {
      e.preventDefault()
      go(active + 1)
    } else if (['ArrowUp', 'ArrowLeft'].includes(e.key)) {
      e.preventDefault()
      go(active - 1)
    }
  }

  return (
    <ScreenFrame index={0} title={meta.label} operator={m.operator} onBack={onBack} hints={[{ keys: ['↑', '↓'], label: ui.select }]}>
      <div className="grid gap-8 lg:grid-cols-[18rem_1fr]">
        <div role="tablist" aria-label="Missions" aria-orientation="vertical" className="flex flex-col gap-3" onKeyDown={onKeyDown}>
          {missions.map((mi, i) => {
            const on = i === active
            return (
              <button
                key={mi.id}
                ref={(el) => (tabs.current[i] = el)}
                role="tab"
                id={`tab-${mi.id}`}
                aria-selected={on}
                aria-controls={`panel-${mi.id}`}
                tabIndex={on ? 0 : -1}
                onClick={() => go(i)}
                className={`group relative p-4 text-left transition-colors duration-150 ${
                  on ? 'bg-paper text-ink' : 'border border-line bg-ink-2 text-paper hover:border-red'
                }`}
                style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% - 14px) 100%, 0 100%)' }}
              >
                <span className={`font-mono text-xs font-bold ${on ? 'text-red' : 'text-red-bright'}`}>{mi.code}</span>
                <span className="slant mt-1 block text-3xl leading-none">{mi.title}</span>
                <span className={`mt-2 block font-mono text-xs ${on ? 'text-ink' : 'text-mute'}`}>
                  {mi.period} · {mi.statusLive ? 'LIVE' : 'COMPLETE'}
                </span>
              </button>
            )
          })}
        </div>

        <div role="tabpanel" id={`panel-${m.id}`} aria-labelledby={`tab-${m.id}`} tabIndex={0} className="min-w-0">
          <h2 className="slant mb-5 text-4xl text-paper sm:text-5xl">
            <span className="text-red">{m.code}</span> {m.title}
          </h2>
          <Dossier m={m} />
        </div>
      </div>
    </ScreenFrame>
  )
}
