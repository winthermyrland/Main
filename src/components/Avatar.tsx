interface Props {
  src: string
  alt: string
  size?: number
  className?: string
}

export default function Avatar({ src, alt, size = 160, className = '' }: Props) {
  return (
    <div
      className={`relative inline-block ${className}`}
      style={{ width: size, height: size }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(closest-side, rgba(139,92,246,0.45), rgba(139,92,246,0) 70%)',
          transform: 'scale(1.15)',
        }}
      />
      <img
        src={src}
        alt={alt}
        width={size}
        height={size}
        loading="eager"
        decoding="async"
        fetchPriority="high"
        className="relative block h-full w-full rounded-full object-cover ring-1 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.85)] ring-white/10"
        draggable={false}
      />
    </div>
  )
}
