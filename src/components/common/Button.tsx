// src/components/common/Button.tsx
// src/components/common/Button.tsx
import type {ButtonHTMLAttributes, ReactNode} from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode
    variant?: 'primary' | 'secondary' | 'accent' | 'ghost' | 'error' | 'success' | 'warning'
    size?: 'xs' | 'sm' | 'md' | 'lg'
    outline?: boolean
    loading?: boolean
    fullWidth?: boolean
}

export const Button = ({
                           children,
                           variant = 'primary',
                           size = 'md',
                           outline = false,
                           loading = false,
                           fullWidth = false,
                           className = '',
                           disabled,
                           ...props
                       }: ButtonProps) => {
    const baseClass = 'btn'
    const variantClass = outline ? `btn-outline btn-${variant}` : `btn-${variant}`
    const sizeClass = `btn-${size}`
    const widthClass = fullWidth ? 'btn-block' : ''
    const loadingClass = loading ? 'loading' : ''

    const combinedClassName = [
        baseClass,
        variantClass,
        sizeClass,
        widthClass,
        loadingClass,
        className,
    ]
        .filter(Boolean)
        .join(' ')

    return (
        <button
            className={combinedClassName}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? '載入中...' : children}
        </button>
    )
}
