import { cn, getCategoryStyle } from '../../lib/utils'

interface BadgeProps {
    label: string
    variant?: 'category' | 'jobtype' | 'custom'
    bg?: string
    textColor?: string
    className?: string
}

export default function Badge({ label, variant = 'category', bg, textColor, className }: BadgeProps) {
    if (variant === 'jobtype') {
        return (
            <span className={cn('inline-block text-xs font-semibold px-3 py-1 rounded border border-success text-success bg-white', className)}>
                {label}
            </span>
        )
    }

    if (variant === 'custom' && bg) {
        return (
            <span
                className={cn('inline-block text-xs font-semibold px-3 py-1 rounded', className)}
                style={{ backgroundColor: bg, color: textColor || '#374151' }}
            >
                {label}
            </span>
        )
    }

    // Default: category
    const style = getCategoryStyle(label)
    return (
        <span
            className={cn('inline-block text-xs font-semibold px-3 py-1 rounded', className)}
            style={{ backgroundColor: style.bg, color: style.text }}
        >
            {label}
        </span>
    )
}
