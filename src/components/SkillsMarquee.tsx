import type { CSSProperties } from 'react'

interface Props {
  items: readonly string[]
  speed?: number
  className?: string
}

export default function SkillsMarquee({
  items,
  speed = 40,
  className = '',
}: Props) {
  if (items.length === 0) return null
  const style: CSSProperties = { animationDuration: `${speed}s` }
  const doubled = [...items, ...items]

  return (
    <div
      className={`marquee relative w-full overflow-hidden ${className}`}
      role="region"
      aria-label="Skills"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 sm:w-32"
        style={{
          background:
            'linear-gradient(to right, var(--color-ink), transparent)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 sm:w-32"
        style={{
          background:
            'linear-gradient(to left, var(--color-ink), transparent)',
        }}
        aria-hidden="true"
      />
      <ul
        className="marquee-track flex w-max items-center gap-8 py-3 whitespace-nowrap"
        style={style}
      >
        {doubled.map((s, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length ? 'true' : undefined}
            className="flex items-center gap-8 font-mono text-[0.78rem] tracking-[0.18em] text-white/55 uppercase"
          >
            <span>{s}</span>
            <span aria-hidden="true" className="text-white/20">
              ·
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
