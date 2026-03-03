interface StatCardProps {
    value: number | string
    label: string
    loading?: boolean
    accent?: string
}

export default function StatCard({ value, label, loading, accent = '#4640DE' }: StatCardProps) {
    if (loading) {
        return (
            <div className="flex-1 bg-[#F5F6FF] rounded-xl px-6 py-7 flex flex-col items-center gap-2 animate-pulse border border-[#EDEDF5]">
                <div className="w-12 h-9 bg-[#E5E7EB] rounded" />
                <div className="w-24 h-4 bg-[#E5E7EB] rounded mt-1" />
            </div>
        )
    }

    return (
        <div className="flex-1 bg-[#F5F6FF] rounded-xl px-6 py-7 flex flex-col items-center gap-1 border border-[#EDEDF5] relative overflow-hidden">
            {/* subtle top accent bar */}
            <div className="absolute top-0 left-0 right-0 h-[3px] rounded-t-xl" style={{ background: accent }} />
            <span className="text-[2.25rem] font-extrabold leading-none" style={{ color: accent }}>
                {value}
            </span>
            <span className="text-sm text-[#6B7280] font-medium mt-1">{label}</span>
        </div>
    )
}
