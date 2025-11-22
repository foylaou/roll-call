// src/components/common/Input.tsx
import {type InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string
    error?: string
    helperText?: string
    inputSize?: 'xs' | 'sm' | 'md' | 'lg'
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    (
        {
            label,
            error,
            helperText,
            inputSize = 'md',
            className = '',
            ...props
        },
        ref
    ) => {
        const sizeClass = `input-${inputSize}`
        const errorClass = error ? 'input-error' : ''

        return (
            <div className="form-control w-full">
                {label && (
                    <label className="label">
                        <span className="label-text">{label}</span>
                    </label>
                )}
                <input
                    ref={ref}
                    className={`input input-bordered ${sizeClass} ${errorClass} ${className}`}
                    {...props}
                />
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

Input.displayName = 'Input'
