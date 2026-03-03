import { Link } from 'react-router-dom'
import type { Job } from '../../types'
import JobCard from '../jobs/JobCard'

interface FeaturedJobsGridProps {
    jobs?: Job[]
    loading?: boolean
}

function SkeletonCard() {
    return (
        <div className="bg-white border border-light-border rounded-card p-6 animate-pulse">
            <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 bg-light-bg rounded-xl" />
                <div className="w-20 h-6 bg-light-bg rounded" />
            </div>
            <div className="w-3/4 h-5 bg-light-bg rounded mb-2" />
            <div className="w-1/2 h-4 bg-light-bg rounded mb-4" />
            <div className="space-y-2 mb-4">
                <div className="w-full h-3 bg-light-bg rounded" />
                <div className="w-4/5 h-3 bg-light-bg rounded" />
                <div className="w-2/3 h-3 bg-light-bg rounded" />
            </div>
            <div className="flex gap-2">
                <div className="w-20 h-6 bg-light-bg rounded" />
                <div className="w-20 h-6 bg-light-bg rounded" />
            </div>
        </div>
    )
}

export default function FeaturedJobsGrid({ jobs, loading = false }: FeaturedJobsGridProps) {
    const displayJobs = jobs ?? []

    return (
        <section className="bg-light py-20">
            <div className="container-main">
                <div className="flex items-end justify-between mb-10">
                    <h2 className="text-3xl font-bold text-dark-text">Featured jobs</h2>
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
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} />)}
                    </div>
                ) : displayJobs.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-dark-muted">No featured jobs found.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {displayJobs.map(job => <JobCard key={job.id} job={job} />)}
                    </div>
                )}
            </div>
        </section>
    )
}
