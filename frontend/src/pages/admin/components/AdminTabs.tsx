import TabButton from '../../../components/ui/TabButton'

export type AdminTab = 'overview' | 'jobs' | 'applications'

interface AdminTabsProps {
    active: AdminTab
    onChange: (tab: AdminTab) => void
    counts?: Partial<Record<AdminTab, number>>
}

const TABS: { id: AdminTab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'jobs', label: 'Jobs' },
    { id: 'applications', label: 'Applications' },
]

export default function AdminTabs({ active, onChange, counts }: AdminTabsProps) {
    return (
        <div className="flex items-center gap-1.5 pt-5">
            {TABS.map(t => (
                <TabButton
                    key={t.id}
                    label={t.label}
                    active={active === t.id}
                    onClick={() => onChange(t.id)}
                    count={counts?.[t.id]}
                />
            ))}
        </div>
    )
}
