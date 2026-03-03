import { useEffect, useState } from 'react'
import StatCard from '../../../components/ui/StatCard'
import { getAdminStats, type AdminStats } from '../../../lib/api'

export default function OverviewTab() {
    const [stats, setStats] = useState<AdminStats | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        getAdminStats()
            .then(res => setStats(res.data))
            .catch(() => setStats({ liveJobs: 0, applicants: 0, shortlisted: 0 }))
            .finally(() => setLoading(false))
    }, [])

    return (
        <div>
            {/* Section header */}
            <div className="mb-6">
                <h2 className="text-base font-bold text-[#25324B]">Job Statistics</h2>
                <p className="text-xs text-[#9CA3AF] mt-0.5">Here is your job listings overview.</p>
            </div>

            {/* Stat cards */}
            <div className="flex gap-4">
                <StatCard
                    value={stats?.liveJobs ?? 0}
                    label="Live Jobs"
                    loading={loading}
                    accent="#4640DE"
                />
                <StatCard
                    value={stats?.applicants ?? 0}
                    label="Applicants"
                    loading={loading}
                    accent="#26C6DA"
                />
                <StatCard
                    value={stats?.shortlisted ?? 0}
                    label="Shortlisted"
                    loading={loading}
                    accent="#FF8C42"
                />
            </div>

            {/* Applicants breakdown */}
            {!loading && stats && (
                <div className="mt-8 pt-6 border-t border-[#F1F2F4]">
                    <h3 className="text-sm font-bold text-[#25324B] mb-4">Applicants Summary</h3>
                    <div className="flex items-center gap-4">
                        <div className="flex-1 bg-[#F5F6FF] rounded-xl px-5 py-4 flex items-center justify-between border border-[#EDEDF5]">
                            <div>
                                <p className="text-2xl font-extrabold text-[#25324B]">{stats.applicants}</p>
                                <p className="text-xs text-[#9CA3AF] mt-0.5">Total Applicants</p>
                            </div>
                            <div className="w-9 h-9 rounded-full bg-[#EEF0FF] flex items-center justify-center">
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                    <circle cx="9" cy="6" r="3.5" stroke="#4640DE" strokeWidth="1.4" />
                                    <path d="M2.5 15.5c0-3.314 2.91-6 6.5-6s6.5 2.686 6.5 6" stroke="#4640DE" strokeWidth="1.4" strokeLinecap="round" />
                                </svg>
                            </div>
                        </div>
                        <div className="flex-1 bg-[#FFF6F0] rounded-xl px-5 py-4 flex items-center justify-between border border-[#FFE6D5]">
                            <div>
                                <p className="text-2xl font-extrabold text-[#25324B]">{stats.shortlisted}</p>
                                <p className="text-xs text-[#9CA3AF] mt-0.5">Shortlisted</p>
                            </div>
                            <div className="w-9 h-9 rounded-full bg-[#FFF0E5] flex items-center justify-center">
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                    <path d="M9 2l1.8 5.4H16l-4.5 3.3 1.7 5.3L9 13l-4.2 3 1.7-5.3L2 7.4h5.2L9 2Z" stroke="#FF8C42" strokeWidth="1.3" strokeLinejoin="round" />
                                </svg>
                            </div>
                        </div>
                        <div className="flex-1 bg-[#F0FDF8] rounded-xl px-5 py-4 flex items-center justify-between border border-[#C6F0E1]">
                            <div>
                                <p className="text-2xl font-extrabold text-[#25324B]">{stats.liveJobs}</p>
                                <p className="text-xs text-[#9CA3AF] mt-0.5">Open Positions</p>
                            </div>
                            <div className="w-9 h-9 rounded-full bg-[#E7FAF2] flex items-center justify-center">
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                    <rect x="2" y="5" width="14" height="11" rx="2" stroke="#26A67A" strokeWidth="1.4" />
                                    <path d="M6 5V4a3 3 0 0 1 6 0v1" stroke="#26A67A" strokeWidth="1.4" strokeLinecap="round" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
