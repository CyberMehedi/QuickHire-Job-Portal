import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import JobCard from '../components/jobs/JobCard'
import JobFilters from '../components/jobs/JobFilters'
import Button from '../components/ui/Button'
import { useJobs } from '../hooks/useJobs'
import type { JobFilters as IJobFilters } from '../types'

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
            </div>
            <div className="flex gap-2">
                <div className="w-20 h-6 bg-light-bg rounded" />
                <div className="w-20 h-6 bg-light-bg rounded" />
            </div>
        </div>
    )
}

export default function JobsPage() {
    const [searchParams, setSearchParams] = useSearchParams()

    const [filters, setFilters] = useState<IJobFilters>({
        q: searchParams.get('q') || '',
        category: searchParams.get('category') || '',
        location: searchParams.get('location') || '',
        sort: searchParams.get('sort') || '',
    })
    const [search, setSearch] = useState(filters.q || '')

    const { jobs, loading } = useJobs(filters)

    useEffect(() => {
        const params: Record<string, string> = {}
        if (filters.q) params.q = filters.q
        if (filters.category) params.category = filters.category
        if (filters.location) params.location = filters.location
        if (filters.sort) params.sort = filters.sort
        setSearchParams(params, { replace: true })
    }, [filters, setSearchParams])

    function handleSearch(e: React.FormEvent) {
        e.preventDefault()
        setFilters(prev => ({ ...prev, q: search }))
    }

    return (
        <div className="min-h-screen flex flex-col bg-light">
            <Navbar />
            <main className="flex-1">
                {/* Page header */}
                <div className="bg-white border-b border-light-border py-10">
                    <div className="container-main">
                        <h1 className="text-3xl font-extrabold text-dark-text mb-2">Find your dream job</h1>
                        <p className="text-dark-muted text-sm mb-6">
                            Showing {loading ? '…' : jobs.length} jobs
                            {filters.q && <> matching "<strong>{filters.q}</strong>"</>}
                            {filters.category && <> in <strong>{filters.category}</strong></>}
                        </p>
                        {/* Quick search bar */}
                        <form onSubmit={handleSearch} className="flex gap-3 max-w-xl">
                            <div className="relative flex-1">
                                <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-subtle" width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" strokeLinecap="round" />
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Search job title or company…"
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    className="w-full border border-light-border rounded pl-9 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                                />
                            </div>
                            <Button type="submit" size="md">Search</Button>
                        </form>
                    </div>
                </div>

                <div className="container-main py-12">
                    <div className="flex gap-10">
                        {/* Sidebar filters */}
                        <div className="hidden lg:block w-64 shrink-0">
                            <div className="bg-white border border-light-border rounded-card p-6 sticky top-6">
                                <JobFilters filters={filters} onChange={setFilters} />
                            </div>
                        </div>

                        {/* Job grid */}
                        <div className="flex-1 min-w-0">
                            {/* Sort bar */}
                            <div className="flex items-center justify-between mb-6">
                                <p className="text-sm text-dark-muted">
                                    {loading ? 'Loading…' : `${jobs.length} result${jobs.length !== 1 ? 's' : ''}`}
                                </p>
                                <select
                                    value={filters.sort || ''}
                                    onChange={e => setFilters(prev => ({ ...prev, sort: e.target.value }))}
                                    className="border border-light-border text-sm rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                                >
                                    <option value="">Most Relevant</option>
                                    <option value="latest">Latest</option>
                                </select>
                            </div>

                            {loading ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                                    {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
                                </div>
                            ) : jobs.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-24 gap-4">
                                    <svg width="64" height="64" fill="none" viewBox="0 0 24 24" stroke="#D6DDEB" strokeWidth="1.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                    <h3 className="text-lg font-bold text-dark-text">No jobs found</h3>
                                    <p className="text-sm text-dark-muted">Try different search terms or clear filters.</p>
                                    <Button variant="outline" size="sm" onClick={() => setFilters({ q: '', category: '', location: '', sort: '' })}>
                                        Clear Filters
                                    </Button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                                    {jobs.map(job => <JobCard key={job.id} job={job} />)}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
