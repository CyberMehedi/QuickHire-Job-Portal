import { Link } from 'react-router-dom'
import type { Job } from '../../types'
import JobRow from '../jobs/JobRow'

interface LatestJobsListProps {
    jobs?: Job[]
    loading?: boolean
}

function SkeletonRow() {
    return (
        <div className="flex items-center gap-4 bg-white border border-light-border rounded-card px-5 py-4 animate-pulse">
            <div className="w-12 h-12 bg-light-bg rounded-xl shrink-0" />
            <div className="flex-1 space-y-2">
                <div className="w-2/5 h-4 bg-light-bg rounded" />
                <div className="w-1/3 h-3 bg-light-bg rounded" />
            </div>
            <div className="flex gap-2">
                <div className="w-20 h-6 bg-light-bg rounded" />
                <div className="w-20 h-6 bg-light-bg rounded" />
            </div>
        </div>
    )
}

export default function LatestJobsList({ jobs, loading = false }: LatestJobsListProps) {
    const displayJobs = jobs ?? []

    return (
        <section className="bg-white py-20">
            <div className="container-main">
                {/* Section header */}
                <div className="flex items-end justify-between mb-10">
                    <h2 className="text-3xl font-bold text-dark-text">Latest jobs open</h2>
                    <Link
                        to="/jobs"
                        className="text-sm font-semibold text-primary flex items-center gap-1 hover:gap-2 transition-all"
                    >
                        Show all jobs
                        <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {Array.from({ length: 6 }).map((_, i) => <SkeletonRow key={i} />)}
                    </div>
                ) : displayJobs.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-dark-muted">No jobs found.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {displayJobs.map(job => <JobRow key={job.id} job={job} />)}
                    </div>
                )}
            </div>
        </section>
    )
}
