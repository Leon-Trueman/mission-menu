import { loadout, loadoutNote, menu } from '@/data/content'
import { ScreenFrame } from '../ScreenFrame'

export function SkillsScreen({ onBack }: { onBack: () => void }) {
  const meta = menu[1]
  return (
    <ScreenFrame index={1} title={meta.label} operator={meta.operator} onBack={onBack}>
      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {loadout.map((group, gi) => (
          <li key={group.category} className="relative border border-line bg-ink-2">
            <div
              className="flex items-baseline justify-between gap-3 bg-paper px-4 py-2 text-ink"
              style={{ clipPath: 'polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%)' }}
            >
              <h2 className="slant text-2xl leading-none">{group.category}</h2>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-ink">
                Slot {String(gi + 1).padStart(2, '0')} · {group.slot}
              </span>
            </div>
            <ul className="divide-y divide-line">
              {group.items.map((item) => (
                <li key={item.name} className="flex items-start justify-between gap-3 px-4 py-3">
                  <div className="min-w-0">
                    <p className="font-mono text-sm font-bold text-paper">{item.name}</p>
                    <p className="mt-0.5 font-mono text-xs text-mute">
                      {item.trainingOnly ? 'Source: ' : 'Used in: '}
                      {item.source}
                    </p>
                  </div>
                  {item.trainingOnly ? (
                    <span className="shrink-0 border border-mute px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-paper">
                      Training only
                    </span>
                  ) : (
                    <span className="shrink-0 bg-red px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-paper">
                      Equipped
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-2xl font-mono text-xs text-mute">{loadoutNote}</p>
    </ScreenFrame>
  )
}
