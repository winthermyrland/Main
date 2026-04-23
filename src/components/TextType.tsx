import { useEffect, useState } from 'react'

interface Props {
  text: string | readonly string[]
  typingSpeed?: number
  pauseDuration?: number
  deleteSpeed?: number
  className?: string
  showCursor?: boolean
  cursorCharacter?: string
  loop?: boolean
}

export default function TextType({
  text,
  typingSpeed = 55,
  pauseDuration = 2400,
  deleteSpeed = 35,
  className,
  showCursor = true,
  cursorCharacter = '|',
  loop = true,
}: Props) {
  const items: readonly string[] =
    typeof text === 'string' ? [text] : text
  const [index, setIndex] = useState(0)
  const [display, setDisplay] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplay(items[0] ?? '')
      return
    }

    if (items.length === 0) return
    const full = items[index % items.length] ?? ''
    let t: ReturnType<typeof setTimeout> | undefined

    if (!deleting && display === full) {
      if (!loop && items.length === 1) return
      t = setTimeout(() => setDeleting(true), pauseDuration)
    } else if (deleting && display === '') {
      setDeleting(false)
      setIndex((i) => (i + 1) % items.length)
    } else if (deleting) {
      t = setTimeout(() => setDisplay((s) => s.slice(0, -1)), deleteSpeed)
    } else {
      t = setTimeout(
        () => setDisplay(full.slice(0, display.length + 1)),
        typingSpeed,
      )
    }

    return () => {
      if (t) clearTimeout(t)
    }
  }, [
    display,
    deleting,
    index,
    items,
    typingSpeed,
    pauseDuration,
    deleteSpeed,
    loop,
  ])

  return (
    <span className={className}>
      {display}
      {showCursor && (
        <span className="type-cursor" aria-hidden="true">
          {cursorCharacter}
        </span>
      )}
    </span>
  )
}
