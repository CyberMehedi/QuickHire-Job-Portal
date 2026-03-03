import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getJobs } from '../../lib/api'

const CATEGORY_DEFS = [
    { name: 'Design', icon: 'design' },
    { name: 'Sales', icon: 'sales' },
    { name: 'Marketing', icon: 'marketing' },
    { name: 'Finance', icon: 'finance' },
    { name: 'Technology', icon: 'tech' },
    { name: 'Engineering', icon: 'eng' },
    { name: 'Business', icon: 'business' },
    { name: 'Human Resource', icon: 'hr' },
]

interface CategoryIconProps { name: string; active?: boolean }

function CategoryIcon({ name, active }: CategoryIconProps) {
    const color = active ? 'white' : '#4640DE'
    const icons: Record<string, React.ReactNode> = {
        design: (
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
        ),
        sales: (
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
        ),
        marketing: (
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
            </svg>
        ),
        finance: (
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        tech: (
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        ),
        eng: (
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
        business: (
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
        ),
        hr: (
            <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke={color} strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
        ),
    }
    return <>{icons[name] || icons.business}</>
}

export default function CategoryGrid() {
    const [counts, setCounts] = useState<Record<string, number>>({})

    useEffect(() => {
        getJobs().then(res => {
            const tally: Record<string, number> = {}
            for (const job of res.data) {
                tally[job.category] = (tally[job.category] ?? 0) + 1
            }
            setCounts(tally)
        }).catch(() => { /* silently keep zero counts */ })
    }, [])

    return (
        <section id="categories" className="bg-white py-20">
            <div className="container-main">
                <div className="flex items-end justify-between mb-10">
                    <h2 className="text-3xl font-bold text-dark-text leading-tight">
                        Explore by{' '}
                        <span className="text-primary">category</span>
                    </h2>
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

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {CATEGORY_DEFS.map(cat => {
                        const jobCount = counts[cat.name] ?? 0
                        return (
                            <Link
                                key={cat.name}
                                to={`/jobs?category=${encodeURIComponent(cat.name)}`}
                                className="group rounded-lg p-6 border transition-all duration-200 flex flex-col gap-3 hover:shadow-card-hover hover:-translate-y-0.5 bg-white border-light-border hover:border-primary"
                            >
                                <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-primary-50">
                                    <CategoryIcon name={cat.icon} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-base mb-1 text-dark-text">
                                        {cat.name}
                                    </h3>
                                    <p className="text-xs flex items-center gap-1 text-dark-muted">
                                        {jobCount} jobs available
                                        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                        </svg>
                                    </p>
                                </div>
                            </Link>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
