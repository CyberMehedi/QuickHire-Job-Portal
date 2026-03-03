import { Link } from 'react-router-dom'
import type { Job } from '../../types'
import Badge from '../ui/Badge'
import { truncate } from '../../lib/utils'

interface JobCardProps {
    job: Job
}

function CompanyLogo({ company, color }: { company: string; color?: string }) {
    const initial = company.charAt(0).toUpperCase()
    return (
        <div
            className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-xl shrink-0"
            style={{ backgroundColor: color || '#4640DE' }}
        >
            {initial}
        </div>
    )
}

export default function JobCard({ job }: JobCardProps) {
    return (
        <Link
            to={`/jobs/${job.id}`}
            className="group block bg-white border border-light-border rounded-card p-6 hover:shadow-card-hover hover:border-primary/30 transition-all duration-200 hover:-translate-y-0.5"
        >
            <div className="flex items-start justify-between mb-4">
                <CompanyLogo company={job.company} color={job.logo_color} />
                <span className="text-xs font-semibold border border-warning text-warning rounded px-3 py-1 shrink-0">
                    {job.job_type}
                </span>
            </div>

            <h3 className="text-base font-bold text-dark-text group-hover:text-primary transition-colors mb-1">
                {job.title}
            </h3>
            <p className="text-sm text-dark-muted mb-3">
                {job.company} &bull; {job.location}
            </p>

            <p className="text-sm text-dark-subtle leading-relaxed mb-4 min-h-[60px]">
                {truncate(job.description, 100)}
            </p>

            <div className="flex flex-wrap gap-2">
                <Badge label={job.category} />
                {job.job_type && <Badge label={job.job_type} variant="jobtype" />}
            </div>
        </Link>
    )
}
