import type { CSSProperties } from 'react'
import type { Social } from '../data/socials'

interface Props {
  items: readonly Social[]
  className?: string
}

export default function SocialLinks({ items, className = '' }: Props) {
  if (items.length === 0) return null

  return (
    <ul
      className={`flex items-center justify-center gap-1 ${className}`}
      aria-label="Social links"
    >
      {items.map(({ label, href, Icon, brand }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link inline-flex h-11 w-11 items-center justify-center rounded-full"
            style={{ ['--brand' as string]: brand } as CSSProperties}
          >
            <Icon aria-hidden="true" className="h-[1.15rem] w-[1.15rem]" />
          </a>
        </li>
      ))}
    </ul>
  )
}
