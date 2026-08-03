import type { CSSProperties } from 'react'

type PatternDividerProps = {
  src: string
  height?: number
  className?: string
}

export default function PatternDivider({ src, height = 24, className = '' }: PatternDividerProps) {
  return (
    <div
      role="presentation"
      className={`pattern-strip w-full ${className}`}
      // El valor va entre comillas dobles: el SVG usa comillas simples sin
      // escapar y, sueltas dentro de un url() sin comillas, rompen el
      // tokenizer CSS (bad-url-token) y hacen que el custom property se
      // descarte entero en vez de aplicarse.
      style={{ height, '--pattern-image': `url("${src}")` } as CSSProperties}
    />
  )
}
