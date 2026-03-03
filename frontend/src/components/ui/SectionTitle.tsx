import { cn } from '../../lib/utils'

interface SectionTitleProps {
    title: React.ReactNode
    subtitle?: string
    action?: React.ReactNode
    center?: boolean
    className?: string
}

export default function SectionTitle({ title, subtitle, action, center = false, className }: SectionTitleProps) {
    return (
        <div className={cn('flex items-end justify-between gap-4', center && 'flex-col items-center text-center', className)}>
            <div>
                {subtitle && (
                    <p className="text-primary text-sm font-semibold tracking-wide mb-2">{subtitle}</p>
                )}
                <h2 className="text-3xl font-bold text-dark-text leading-tight">{title}</h2>
            </div>
            {action && !center && <div className="shrink-0">{action}</div>}
        </div>
    )
}
