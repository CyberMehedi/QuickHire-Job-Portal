import { useState, useEffect } from 'react'
import type { JobFilters } from '../../types'
import Button from '../ui/Button'

const CATEGORIES = ['Design', 'Sales', 'Marketing', 'Finance', 'Technology', 'Engineering', 'Business', 'Human Resource']
const LOCATIONS = ['New York, USA', 'Remote', 'San Francisco, USA', 'Los Angeles, USA', 'Austin, USA', 'Chicago, USA', 'Toronto, CA', 'Paris, FR', 'Seattle, USA', 'Boston, USA', 'Ottawa, CA']

interface JobFiltersProps {
    filters: JobFilters
    onChange: (f: JobFilters) => void
}

export default function JobFilters({ filters, onChange }: JobFiltersProps) {
    const [local, setLocal] = useState<JobFilters>(filters)

    useEffect(() => { setLocal(filters) }, [filters])

    function handleCategory(cat: string) {
        setLocal(prev => {
            const next = { ...prev, category: prev.category === cat ? '' : cat }
            onChange(next)
            return next
        })
    }

    function handleLocation(loc: string) {
        setLocal(prev => {
            const next = { ...prev, location: prev.location === loc ? '' : loc }
            onChange(next)
            return next
        })
    }

    function clearAll() {
        const cleared: JobFilters = { q: '', category: '', location: '', sort: '' }
        setLocal(cleared)
        onChange(cleared)
    }

    return (
        <aside className="w-full">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-base font-bold text-dark-text">Filter Jobs</h3>
                <button onClick={clearAll} className="text-xs text-primary font-semibold hover:underline">
                    Clear all
                </button>
            </div>

            {/* Category filter */}
            <div className="mb-8">
                <h4 className="text-sm font-bold text-dark-text mb-4">Category</h4>
                <div className="space-y-3">
                    {CATEGORIES.map(cat => (
                        <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                            <div
                                onClick={() => handleCategory(cat)}
                                className={`w-4 h-4 rounded border-2 flex items-center justify-center shrink-0 transition-colors cursor-pointer ${local.category === cat ? 'bg-primary border-primary' : 'border-light-border group-hover:border-primary'
                                    }`}
                            >
                                {local.category === cat && (
                                    <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="3">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                )}
                            </div>
                            <span
                                onClick={() => handleCategory(cat)}
                                className={`text-sm transition-colors ${local.category === cat ? 'text-primary font-semibold' : 'text-dark-muted'}`}
                            >
                                {cat}
                            </span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Location filter */}
            <div>
                <h4 className="text-sm font-bold text-dark-text mb-4">Location</h4>
                <div className="space-y-3">
                    {LOCATIONS.map(loc => (
                        <label key={loc} className="flex items-center gap-3 cursor-pointer group">
                            <div
                                onClick={() => handleLocation(loc)}
                                className={`w-4 h-4 rounded border-2 flex items-center justify-center shrink-0 transition-colors cursor-pointer ${local.location === loc ? 'bg-primary border-primary' : 'border-light-border group-hover:border-primary'
                                    }`}
                            >
                                {local.location === loc && (
                                    <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="3">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                    </svg>
                                )}
                            </div>
                            <span
                                onClick={() => handleLocation(loc)}
                                className={`text-sm transition-colors ${local.location === loc ? 'text-primary font-semibold' : 'text-dark-muted'}`}
                            >
                                {loc}
                            </span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="mt-8">
                <Button size="md" className="w-full" onClick={() => onChange(local)}>
                    Apply Filters
                </Button>
            </div>
        </aside>
    )
}
