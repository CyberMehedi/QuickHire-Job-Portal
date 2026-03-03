import type { ReactNode } from 'react'

interface ListRowProps {
    left: ReactNode
    right: ReactNode
    loading?: boolean
    /** Optional hex color for the left accent square (e.g. company logo placeholder) */
    accentColor?: string
}

export default function ListRow({ left, right, loading, accentColor }: ListRowProps) {
    if (loading) {
        return (
            <div className="bg-[#F9FAFB] border border-[#F1F2F4] rounded-xl px-5 py-4 flex items-center gap-4 animate-pulse">
                <div className="w-10 h-10 rounded-lg bg-[#E5E7EB] flex-shrink-0" />
                <div className="flex-1 space-y-2">
                    <div className="w-40 h-4 bg-[#E5E7EB] rounded" />
                    <div className="w-28 h-3 bg-[#E5E7EB] rounded" />
                </div>
                <div className="w-16 h-4 bg-[#E5E7EB] rounded" />
            </div>
        )
    }

    return (
        <div className="bg-[#F9FAFB] border border-[#F1F2F4] rounded-xl px-5 py-3.5 flex items-center gap-4 hover:border-[#DDDCF8] hover:bg-[#FAFAFF] transition-colors">
            {accentColor && (
                <div
                    className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center text-white text-sm font-bold shadow-sm"
                    style={{ background: accentColor }}
                />
            )}
            <div className="flex-1 min-w-0">{left}</div>
            <div className="flex-shrink-0">{right}</div>
        </div>
    )
}
