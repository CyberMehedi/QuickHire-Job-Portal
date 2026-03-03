import { useParams, Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import ApplyForm from '../components/jobs/ApplyForm'
import Badge from '../components/ui/Badge'
import { useJob } from '../hooks/useJobs'

function CompanyLogo({ company, color }: { company: string; color?: string }) {
    const initial = company.charAt(0).toUpperCase()
    return (
        <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shrink-0"
            style={{ backgroundColor: color || '#4640DE' }}
        >
            {initial}
        </div>
    )
}

function SkeletonDetail() {
    return (
        <div className="animate-pulse space-y-6">
            <div className="h-8 bg-light-bg rounded w-1/2" />
            <div className="h-5 bg-light-bg rounded w-1/3" />
            <div className="h-4 bg-light-bg rounded w-full" />
            <div className="h-4 bg-light-bg rounded w-full" />
            <div className="h-4 bg-light-bg rounded w-3/4" />
        </div>
    )
}

export default function JobDetailPage() {
    const { id } = useParams<{ id: string }>()
    const { job, loading, error } = useJob(Number(id))

    return (
        <div className="min-h-screen flex flex-col bg-light">
            <Navbar />
            <main className="flex-1">
                {/* Breadcrumb */}
                <div className="bg-white border-b border-light-border py-4">
                    <div className="container-main">
                        <nav className="text-sm text-dark-muted flex items-center gap-2">
                            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                            <Link to="/jobs" className="hover:text-primary transition-colors">Jobs</Link>
                            {job && (
                                <>
                                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                    </svg>
                                    <span className="text-dark-text font-medium truncate max-w-[200px]">{job.title}</span>
                                </>
                            )}
                        </nav>
                    </div>
                </div>

                <div className="container-main py-12">
                    {loading ? (
                        <div className="max-w-4xl mx-auto">
                            <SkeletonDetail />
                        </div>
                    ) : error || !job ? (
                        <div className="flex flex-col items-center justify-center py-24 gap-4">
                            <svg width="64" height="64" fill="none" viewBox="0 0 24 24" stroke="#D6DDEB" strokeWidth="1.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <h3 className="text-xl font-bold text-dark-text">Job not found</h3>
                            <p className="text-sm text-dark-muted">This job may have been removed or the link is incorrect.</p>
                            <Link to="/jobs" className="text-sm font-semibold text-primary hover:underline">Browse all jobs →</Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Main content */}
                            <div className="lg:col-span-2 space-y-8">
                                {/* Header card */}
                                <div className="bg-white border border-light-border rounded-card p-8">
                                    <div className="flex items-start gap-5 mb-6">
                                        <CompanyLogo company={job.company} color={job.logo_color} />
                                        <div className="flex-1">
                                            <h1 className="text-2xl font-extrabold text-dark-text mb-1">{job.title}</h1>
                                            <p className="text-dark-muted text-sm">
                                                {job.company} &bull; {job.location}
                                            </p>
                                        </div>
                                        <span className="hidden sm:inline text-xs font-semibold border border-warning text-warning rounded px-3 py-1">
                                            {job.job_type}
                                        </span>
                                    </div>

                                    <div className="flex flex-wrap gap-3 pt-6 border-t border-light-border">
                                        <Badge label={job.category} />
                                        <Badge label={job.job_type} variant="jobtype" />
                                        {job.salary && (
                                            <span className="text-xs font-semibold bg-success/10 text-success rounded px-3 py-1">
                                                {job.salary}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Description */}
                                <div className="bg-white border border-light-border rounded-card p-8">
                                    <h2 className="text-lg font-bold text-dark-text mb-4">Job Description</h2>
                                    <div className="text-sm text-dark-muted leading-relaxed whitespace-pre-wrap">
                                        {job.description}
                                    </div>
                                </div>

                                {/* Requirements (static) */}
                                <div className="bg-white border border-light-border rounded-card p-8">
                                    <h2 className="text-lg font-bold text-dark-text mb-4">Requirements</h2>
                                    <ul className="space-y-2 text-sm text-dark-muted">
                                        {[
                                            `3+ years of experience in ${job.category.toLowerCase()} roles`,
                                            'Strong communication and collaboration skills',
                                            'Ability to work in a fast-paced, startup environment',
                                            'Proficiency with modern tools and workflows',
                                            'Portfolio or work samples preferred',
                                        ].map((req, i) => (
                                            <li key={i} className="flex items-start gap-2">
                                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#4640DE" strokeWidth="2" className="shrink-0 mt-0.5">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                </svg>
                                                {req}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* Apply sidebar */}
                            <div className="space-y-6">
                                {/* Company info */}
                                <div className="bg-white border border-light-border rounded-card p-6">
                                    <h3 className="text-sm font-bold text-dark-text mb-4">About the Company</h3>
                                    <div className="flex items-center gap-3 mb-4">
                                        <CompanyLogo company={job.company} color={job.logo_color} />
                                        <div>
                                            <p className="font-bold text-dark-text text-sm">{job.company}</p>
                                            <p className="text-xs text-dark-muted">{job.location}</p>
                                        </div>
                                    </div>
                                    <div className="space-y-2 text-xs text-dark-muted">
                                        <div className="flex items-center gap-2">
                                            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            {job.location}
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                            {job.category}
                                        </div>
                                    </div>
                                </div>

                                {/* Apply form */}
                                <div className="bg-white border border-light-border rounded-card p-6">
                                    <h3 className="text-base font-bold text-dark-text mb-5">Apply for this job</h3>
                                    <ApplyForm jobId={job.id} jobTitle={job.title} />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </div>
    )
}
