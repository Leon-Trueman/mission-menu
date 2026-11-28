import { profile } from '@/data/content'

// Duotone ink → red. Applied to the optional photo (public/hero.jpg).
function DuotoneFilter() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <filter id="duotone-red" colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values="0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0 0 0 1 0" />
        <feComponentTransfer>
          {/* shadows = ink (#0A0A0A), highlights = brand red (#E11D2E) */}
          <feFuncR type="table" tableValues="0.039 0.882" />
          <feFuncG type="table" tableValues="0.039 0.114" />
          <feFuncB type="table" tableValues="0.039 0.180" />
        </feComponentTransfer>
      </filter>
    </svg>
  )
}

/** Left-side "character" art of the main menu. Decorative. */
export function Hero({ index }: { index: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* big diagonal red field */}
      <div
        className="absolute inset-y-0 left-0 w-[115%] bg-red md:w-[62%]"
        style={{ clipPath: 'polygon(0 0, 78% 0, 46% 100%, 0 100%)' }}
      />
      {/* black slash through the red field */}
      <div
        className="absolute inset-y-0 left-0 w-[115%] bg-ink md:w-[62%]"
        style={{ clipPath: 'polygon(58% 0, 64% 0, 32% 100%, 26% 100%)' }}
      />
      {/* thin white blade */}
      <div
        className="absolute inset-y-0 left-0 w-[115%] bg-paper md:w-[62%]"
        style={{ clipPath: 'polygon(81% 0, 81.6% 0, 49.6% 100%, 49% 100%)' }}
      />

      {__HAS_HERO__ ? (
        <>
          <DuotoneFilter />
          <img
            src="/hero.jpg"
            alt=""
            className="absolute bottom-0 left-0 h-[92%] w-auto max-w-none object-cover md:h-full"
            style={{ filter: 'url(#duotone-red) contrast(1.15)', clipPath: 'polygon(0 0, 88% 0, 58% 100%, 0 100%)' }}
          />
        </>
      ) : (
        <div className="absolute bottom-[-3vh] left-[3vw] select-none md:bottom-[-4vh]">
          <span
            className="slant block font-display leading-[0.8] text-ink"
            style={{ fontSize: 'clamp(14rem, 58vh, 36rem)' }}
          >
            {profile.initials}
          </span>
        </div>
      )}

      {/* outlined initials echo */}
      <span
        className="slant absolute right-[-2vw] top-[-4vh] outline-text hidden font-display leading-none md:block"
        style={{ fontSize: 'clamp(10rem, 34vh, 26rem)' }}
      >
        {String(index + 1).padStart(2, '0')}
      </span>

      {/* telemetry ticks along the bottom edge */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-[repeating-linear-gradient(90deg,theme(colors.paper)_0_2px,transparent_2px_14px)] opacity-20" />
    </div>
  )
}
