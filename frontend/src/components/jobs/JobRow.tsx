import { Link } from 'react-router-dom'
import type { Job } from '../../types'
import Badge from '../ui/Badge'

interface JobRowProps {
    job: Job
}

function CompanyLogo({ company, color }: { company: string; color?: string }) {
    const initial = company.charAt(0).toUpperCase()
    return (
        <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg shrink-0"
            style={{ backgroundColor: color || '#4640DE' }}
        >
            {initial}
        </div>
    )
}

export default function JobRow({ job }: JobRowProps) {
    return (
        <Link
            to={`/jobs/${job.id}`}
            className="group flex items-center gap-4 bg-white border border-light-border rounded-card px-5 py-4 hover:shadow-card hover:border-primary/30 transition-all duration-200"
        >
            <CompanyLogo company={job.company} color={job.logo_color} />

            <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-dark-text group-hover:text-primary transition-colors truncate">
                    {job.title}
                </h3>
                <p className="text-xs text-dark-muted truncate">{job.company} &bull; {job.location}</p>
            </div>

            <div className="hidden sm:flex items-center gap-2 shrink-0">
                <Badge label={job.job_type} variant="jobtype" />
                <Badge label={job.category} />
            </div>

            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#7C8493" strokeWidth="2" className="shrink-0 hidden md:block group-hover:stroke-primary transition-colors">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
        </Link>
    )
}
