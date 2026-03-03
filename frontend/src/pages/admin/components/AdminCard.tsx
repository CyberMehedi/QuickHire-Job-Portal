import type { ReactNode } from 'react'

export default function AdminCard({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-[#F6F7FF] flex items-start justify-center py-10 px-4">
            <div className="w-full max-w-5xl bg-white rounded-2xl shadow-[0_2px_24px_rgba(70,64,222,0.10)] p-10">
                {children}
            </div>
        </div>
    )
}
