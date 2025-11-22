// src/components/common/Select.tsx
import {type SelectHTMLAttributes, forwardRef } from 'react'
import type { Option } from '../../types'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
    label?: string
    error?: string
    helperText?: string
    options: Option[]
    placeholder?: string
    selectSize?: 'xs' | 'sm' | 'md' | 'lg'
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
    (
        {
            label,
            error,
            helperText,
            options,
            placeholder = '請選擇',
            selectSize = 'md',
            className = '',
            ...props
        },
        ref
    ) => {
        const sizeClass = `select-${selectSize}`
        const errorClass = error ? 'select-error' : ''

        return (
            <div className="form-control w-full">
                {label && (
                    <label className="label">
                        <span className="label-text">{label}</span>
                    </label>
                )}
                <select
                    ref={ref}
                    className={`select select-bordered ${sizeClass} ${errorClass} ${className}`}
                    {...props}
                >
                    <option value="" disabled>
                        {placeholder}
                    </option>
                    {options.map((option) => (
                        <option
                            key={option.value}
                            value={option.value}
                            disabled={option.disabled}
                        >
                            {option.label}
                        </option>
                    ))}
                </select>
                {(error || helperText) && (
                    <label className="label">
                        {error ? (
                            <span className="label-text-alt text-error">{error}</span>
                        ) : (
                            <span className="label-text-alt">{helperText}</span>
                        )}
                    </label>
                )}
            </div>
        )
    }
)

Select.displayName = 'Select'
