// src/components/common/Badge.tsx
// src/components/common/Badge.tsx
import type {ReactNode} from 'react'
import type { StatusBadge } from '../../types'

interface BadgeProps {
    children: ReactNode
    variant?: StatusBadge
    size?: 'xs' | 'sm' | 'md' | 'lg'
    outline?: boolean
    className?: string
}

export const Badge = ({
                          children,
                          variant = 'neutral',
                          size = 'md',
                          outline = false,
                          className = '',
                      }: BadgeProps) => {
    const variantClass = `badge-${variant}`
    const sizeClass = `badge-${size}`
    const outlineClass = outline ? 'badge-outline' : ''

    return (
        <span
            className={`badge ${variantClass} ${sizeClass} ${outlineClass} ${className}`}
        >
      {children}
    </span>
    )
}
