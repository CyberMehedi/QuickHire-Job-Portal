import { type SelectHTMLAttributes, forwardRef } from 'react'
import { cn } from '../../lib/utils'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
    label?: string
    error?: string
    leftIcon?: React.ReactNode
    options: { value: string; label: string }[]
    placeholder?: string
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
    ({ label, error, leftIcon, options, placeholder = 'Select...', className, ...props }, ref) => {
        return (
            <div className="flex flex-col gap-1 w-full">
                {label && (
                    <label className="text-sm font-semibold text-dark-text">
                        {label}
                    </label>
                )}
                <div className="relative">
                    {leftIcon && (
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-subtle pointer-events-none">
                            {leftIcon}
                        </div>
                    )}
                    <select
                        ref={ref}
                        className={cn(
                            'w-full border rounded px-4 py-3 text-sm text-dark-text bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition cursor-pointer',
                            error ? 'border-danger' : 'border-light-border',
                            !!leftIcon && 'pl-10',
                            className
                        )}
                        {...props}
                    >
                        <option value="">{placeholder}</option>
                        {options.map(o => (
                            <option key={o.value} value={o.value}>{o.label}</option>
                        ))}
                    </select>
                    {/* chevron */}
                    <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-dark-subtle">
                        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                        </svg>
                    </div>
                </div>
                {error && <p className="text-xs text-danger">{error}</p>}
            </div>
        )
    }
)

Select.displayName = 'Select'
export default Select
