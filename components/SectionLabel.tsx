interface SectionLabelProps {
  children: React.ReactNode
  className?: string
  light?: boolean
}

export function SectionLabel({ children, className = '', light = false }: SectionLabelProps) {
  return (
    <p
      className={`text-xs font-medium uppercase tracking-widest ${
        light ? 'text-neutral-400' : 'text-neutral-500'
      } ${className}`}
    >
      {children}
    </p>
  )
}
