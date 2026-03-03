interface TabButtonProps {
    label: string
    active: boolean
    onClick: () => void
    count?: number
}

export default function TabButton({ label, active, onClick, count }: TabButtonProps) {
    return (
        <button
            onClick={onClick}
            className={`px-5 py-2 text-sm font-semibold rounded-full transition-all flex items-center gap-2 ${active
                    ? 'bg-[#4640DE] text-white shadow-[0_2px_8px_rgba(70,64,222,0.30)]'
                    : 'text-[#6B7280] hover:text-[#25324B] hover:bg-[#F3F4F6]'
                }`}
        >
            {label}
            {count !== undefined && (
                <span
                    className={`text-xs font-bold px-1.5 py-0.5 rounded-full leading-none ${active ? 'bg-white/25 text-white' : 'bg-[#E5E7EB] text-[#6B7280]'
                        }`}
                >
                    {count}
                </span>
            )}
        </button>
    )
}
