import { type InputHTMLAttributes, forwardRef } from 'react'
import { cn } from '../../lib/utils'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string
    error?: string
    leftIcon?: React.ReactNode
}

const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, leftIcon, className, ...props }, ref) => {
        return (
            <div className="flex flex-col gap-1 w-full">
                {label && (
                    <label className="text-sm font-semibold text-dark-text">
                        {label}
                    </label>
                )}
                <div className="relative">
                    {leftIcon && (
                        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-subtle">
                            {leftIcon}
                        </div>
                    )}
                    <input
                        ref={ref}
                        className={cn(
                            'w-full border rounded px-4 py-3 text-sm text-dark-text placeholder:text-dark-subtle focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition',
                            error ? 'border-danger' : 'border-light-border',
                            !!leftIcon && 'pl-10',
                            className
                        )}
                        {...props}
                    />
                </div>
                {error && <p className="text-xs text-danger">{error}</p>}
            </div>
        )
    }
)

Input.displayName = 'Input'
export default Input
