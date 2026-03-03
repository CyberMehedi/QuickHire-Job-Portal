import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ListRow from '../../../components/ui/ListRow'
import { getApplications, getAdminJobs } from '../../../lib/api'
import type { ApplicationWithJob, Job } from '../../../types'

export default function ApplicationsTab() {
    const [applications, setApplications] = useState<ApplicationWithJob[]>([])
    const [jobs, setJobs] = useState<Job[]>([])
    const [filterJobId, setFilterJobId] = useState<string>('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        Promise.all([loadApps(), loadJobs()])
    }, [])

    async function loadApps(jobId?: number) {
        setLoading(true)
        setError('')
        try {
            const res = await getApplications(jobId)
            setApplications(res.data)
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'Failed to load.')
        } finally {
            setLoading(false)
        }
    }

    async function loadJobs() {
        try {
            const res = await getAdminJobs()
            setJobs(res.data)
        } catch { /* ignore */ }
    }

    function handleFilter(e: React.ChangeEvent<HTMLSelectElement>) {
        const val = e.target.value
        setFilterJobId(val)
        loadApps(val === '' ? undefined : Number(val))
    }

    return (
        <div>
            {/* toolbar */}
            <div className="flex items-center justify-between mb-5">
                <p className="text-sm font-semibold text-[#6B7280] uppercase tracking-wide">
                    {loading ? 'Applications' : `${applications.length} Application${applications.length !== 1 ? 's' : ''}`}
                </p>
                <select
                    value={filterJobId}
                    onChange={handleFilter}
                    className="text-sm border border-[#E5E7EB] rounded-lg px-3 py-1.5 text-[#25324B] focus:outline-none focus:ring-1 focus:ring-[#4640DE]"
                >
                    <option value="">All jobs</option>
                    {jobs.map(j => (
                        <option key={j.id} value={j.id}>{j.title} – {j.company}</option>
                    ))}
                </select>
            </div>

            {error && (
                <div className="mb-4 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5 text-sm text-red-600">{error}</div>
            )}

            <div className="space-y-2.5">
                {loading ? (
                    Array.from({ length: 4 }).map((_, i) => <ListRow key={i} left={null} right={null} loading />)
                ) : applications.length === 0 ? (
                    <p className="text-center py-10 text-sm text-[#9CA3AF]">No applications yet.</p>
                ) : (
                    applications.map(app => (
                        <ListRow
                            key={app.id}
                            left={
                                <div>
                                    <p className="text-sm font-bold text-[#25324B]">{app.name}</p>
                                    <p className="text-xs text-[#9CA3AF] mt-0.5">
                                        {app.email}
                                        {app.job_title && (
                                            <> · <Link to={`/jobs/${app.job_id}`} className="text-[#4640DE] hover:underline">{app.job_title}</Link></>
                                        )}
                                    </p>
                                </div>
                            }
                            right={
                                <div className="flex items-center gap-3">
                                    <span className="text-xs text-[#9CA3AF]">
                                        {new Date(app.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                    </span>
                                    <a
                                        href={app.resume_link}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-xs font-semibold text-[#4640DE] hover:underline"
                                    >
                                        View →
                                    </a>
                                </div>
                            }
                        />
                    ))
                )}
            </div>
        </div>
    )
}
