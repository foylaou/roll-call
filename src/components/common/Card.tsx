// src/components/common/Card.tsx
// src/components/common/Card.tsx
import type {ReactNode} from 'react'

interface CardProps {
    children: ReactNode
    title?: string
    actions?: ReactNode
    className?: string
    compact?: boolean
    bordered?: boolean
}

export const Card = ({
                         children,
                         title,
                         actions,
                         className = '',
                         compact = false,
                         bordered = true,
                     }: CardProps) => {
    const borderedClass = bordered ? 'card-bordered' : ''
    const compactClass = compact ? 'card-compact' : ''

    return (
        <div className={`card bg-base-100 ${borderedClass} ${compactClass} ${className}`}>
            <div className="card-body">
                {(title || actions) && (
                    <div className="flex justify-between items-center mb-2">
                        {title && <h2 className="card-title">{title}</h2>}
                        {actions && <div className="card-actions">{actions}</div>}
                    </div>
                )}
                {children}
            </div>
        </div>
    )
}
