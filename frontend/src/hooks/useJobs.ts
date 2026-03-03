import { useState, useEffect, useCallback } from 'react'
import type { Job, JobFilters } from '../types'
import { getJobs, getJob } from '../lib/api'

export function useJobs(filters: JobFilters = {}) {
    const [jobs, setJobs] = useState<Job[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const filterKey = JSON.stringify(filters)

    const fetch = useCallback(async () => {
        setLoading(true)
        setError(null)
        try {
            const res = await getJobs(filters)
            setJobs(res.data)
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Failed to load jobs.')
            setJobs([])
        } finally {
            setLoading(false)
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [filterKey])

    useEffect(() => {
        fetch()
    }, [fetch])

    return { jobs, loading, error, refetch: fetch }
}

export function useFeaturedJobs() {
    const [jobs, setJobs] = useState<Job[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let cancelled = false
            ; (async () => {
                try {
                    const res = await getJobs({ featured: '1' })
                    if (!cancelled) setJobs(res.data)
                } catch {
                    if (!cancelled) setJobs([])
                } finally {
                    if (!cancelled) setLoading(false)
                }
            })()
        return () => { cancelled = true }
    }, [])

    return { jobs, loading }
}

export function useLatestJobs() {
    const [jobs, setJobs] = useState<Job[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let cancelled = false
            ; (async () => {
                try {
                    const res = await getJobs({ sort: 'latest' })
                    if (!cancelled) setJobs(res.data.slice(0, 6))
                } catch {
                    if (!cancelled) setJobs([])
                } finally {
                    if (!cancelled) setLoading(false)
                }
            })()
        return () => { cancelled = true }
    }, [])

    return { jobs, loading }
}

export function useJob(id: number) {
    const [job, setJob] = useState<Job | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        let cancelled = false
            ; (async () => {
                try {
                    const res = await getJob(id)
                    if (!cancelled) setJob(res.data)
                } catch {
                    if (!cancelled) setError('Job not found.')
                } finally {
                    if (!cancelled) setLoading(false)
                }
            })()
        return () => { cancelled = true }
    }, [id])

    return { job, loading, error }
}
