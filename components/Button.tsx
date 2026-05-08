import Link from 'next/link'

interface ButtonProps {
  variant?: 'primary' | 'secondary'
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  children: React.ReactNode
  className?: string
  disabled?: boolean
}

export function Button({
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  children,
  className = '',
  disabled = false,
}: ButtonProps) {
  const baseClasses =
    'inline-flex items-center justify-center px-6 py-3 text-[15px] font-medium leading-none transition-opacity duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-50 disabled:cursor-not-allowed'

  const variantClasses =
    variant === 'primary'
      ? 'bg-[#0A0A0A] text-white hover:opacity-80'
      : 'bg-transparent text-[#0A0A0A] border border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white'

  const allClasses = `${baseClasses} ${variantClasses} ${className}`

  if (href) {
    return (
      <Link href={href} className={allClasses}>
        {children}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} className={allClasses} disabled={disabled}>
      {children}
    </button>
  )
}
