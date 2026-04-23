import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  s: number
  vy: number
  a: number
}

interface Props {
  count?: number
  maxSize?: number
  baseOpacity?: number
  className?: string
}

export default function PixelSnow({
  count = 140,
  maxSize = 2,
  baseOpacity = 0.6,
  className = '',
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let particles: Particle[] = []
    let raf = 0

    const seed = () => {
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        s: Math.max(1, Math.round(Math.random() * maxSize)),
        vy: 0.06 + Math.random() * 0.4,
        a: baseOpacity * (0.35 + Math.random() * 0.65),
      }))
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
    }

    const paintStatic = () => {
      ctx.clearRect(0, 0, width, height)
      for (const p of particles) {
        ctx.fillStyle = `rgba(255,255,255,${(p.a * 0.65).toFixed(3)})`
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s)
      }
    }

    const tick = () => {
      ctx.clearRect(0, 0, width, height)
      for (const p of particles) {
        p.y += p.vy
        if (p.y > height + p.s) {
          p.y = -p.s
          p.x = Math.random() * width
        }
        ctx.fillStyle = `rgba(255,255,255,${p.a.toFixed(3)})`
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.s, p.s)
      }
      raf = requestAnimationFrame(tick)
    }

    resize()
    window.addEventListener('resize', resize)

    if (reducedMotion) {
      paintStatic()
    } else {
      raf = requestAnimationFrame(tick)
    }

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(raf)
    }
  }, [count, maxSize, baseOpacity])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block h-full w-full ${className}`}
    />
  )
}
