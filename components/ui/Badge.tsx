interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'discount' | 'primary' | 'top'
}

export default function Badge({ children, variant = 'default' }: BadgeProps) {
  const styles: Record<string, string> = {
    default: 'bg-gray-800 text-white',
    discount: 'bg-crimson text-white',
    primary: 'bg-primary text-white',
    top: 'bg-gray-800 text-white',
  }
  return (
    <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded ${styles[variant]}`}>
      {children}
    </span>
  )
}
