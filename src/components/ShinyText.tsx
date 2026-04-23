interface Props {
  text: string
  className?: string
}

export default function ShinyText({ text, className = '' }: Props) {
  return <span className={`shiny-text ${className}`}>{text}</span>
}
