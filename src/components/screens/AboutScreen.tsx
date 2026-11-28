import { about, menu, profile, ui } from '@/data/content'
import { ScreenFrame } from '../ScreenFrame'

/** Phone-style chat: a neutral operator asks, Leon answers with plain facts. */
export function AboutScreen({ onBack }: { onBack: () => void }) {
  const meta = menu[2]
  return (
    <ScreenFrame index={2} title={meta.label} operator={meta.operator} onBack={onBack}>
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,26rem)_1fr]">
        {/* phone */}
        <section
          aria-label={about.channel}
          className="mx-auto w-full max-w-[26rem] -rotate-1 border-[6px] border-paper bg-ink-2 shadow-[10px_10px_0_theme(colors.red.DEFAULT)]"
        >
          <div className="flex items-center justify-between bg-paper px-4 py-2 text-ink">
            <span className="font-mono text-xs font-bold uppercase tracking-wider">{about.channel}</span>
            <span className="font-mono text-xs font-bold" aria-hidden="true">
              ● REC
            </span>
          </div>
          <ol className="space-y-3 p-4">
            {about.thread.map((msg, i) => {
              const mine = msg.from === 'lt'
              return (
                <li key={i} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] ${mine ? 'text-right' : ''}`}>
                    <p className="mb-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-mute">
                      {mine ? profile.initials : ui.operator}
                    </p>
                    <p
                      className={`px-3 py-2 text-left text-sm leading-snug ${
                        mine ? 'bg-red text-paper' : 'border border-line bg-ink text-paper'
                      }`}
                      style={{
                        clipPath: mine
                          ? 'polygon(0 0, 100% 0, 100% 100%, 10px 100%)'
                          : 'polygon(0 0, 100% 0, calc(100% - 10px) 100%, 0 100%)',
                      }}
                    >
                      {msg.text}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        </section>

        {/* file card */}
        <section aria-labelledby="file-title" className="border border-line">
          <h2 id="file-title" className="slant bg-red px-4 py-2 text-3xl text-paper">
            {profile.name}
          </h2>
          <dl className="divide-y divide-line">
            {about.facts.map((f) => (
              <div key={f.k} className="grid grid-cols-[7rem_1fr] gap-3 px-4 py-3">
                <dt className="label pt-0.5">{f.k}</dt>
                <dd className="font-mono text-sm text-paper">{f.v}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </ScreenFrame>
  )
}
