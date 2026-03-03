import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import AdminLayout from '../components/layout/AdminLayout'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import Badge from '../components/ui/Badge'
import { useJobs } from '../hooks/useJobs'
import { createJob, deleteJob, getApplications } from '../lib/api'
import type { Job, ApplicationWithJob } from '../types'

const CATEGORIES = ['Design', 'Sales', 'Marketing', 'Finance', 'Technology', 'Engineering', 'Business', 'Human Resource']
const LOCATIONS   = ['New York, USA', 'Remote', 'San Francisco, USA', 'Los Angeles, USA', 'Austin, USA', 'Chicago, USA', 'Toronto, CA', 'Paris, FR', 'Seattle, USA', 'Boston, USA', 'Ottawa, CA']
const JOB_TYPES   = ['Full Time', 'Part Time', 'Contract', 'Freelance', 'Internship']

interface FormState {
    title: string; company: string; location: string; category: string
    description: string; job_type: string; salary: string; featured: string; logo_color: string
}

const EMPTY_FORM: FormState = {
    title: '', company: '', location: '', category: '',
    description: '', job_type: 'Full Time', salary: '', featured: '0', logo_color: '#4640DE',
}

type TabType = 'jobs' | 'create' | 'applications'

export default function AdminPage() {
    const { jobs, loading: jobsLoading, refetch } = useJobs({})
    const [tab, setTab] = useState<TabType>('jobs')

    const [form, setForm]                   = useState<FormState>(EMPTY_FORM)
    const [errors, setErrors]               = useState<Partial<Record<keyof FormState, string>>>({})
    const [submitting, setSubmitting]       = useState(false)
    const [submitSuccess, setSubmitSuccess] = useState(false)
    const [submitError, setSubmitError]     = useState('')

    const [deletingId, setDeletingId]         = useState<number | null>(null)
    const [confirmDelete, setConfirmDelete]   = useState<number | null>(null)

    const [applications, setApplications] = useState<ApplicationWithJob[]>([])
    const [appsLoading, setAppsLoading]   = useState(false)
    const [appsError, setAppsError]       = useState('')

    useEffect(() => {
        if (tab === 'applications') loadApplications()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [tab])

    async function loadApplications(jobId?: number) {
        setAppsLoading(true)
        setAppsError('')
        try {
            const res = await getApplications(jobId)
            setApplications(res.data)
        } catch (err: unknown) {
            setAppsError(err instanceof Error ? err.message : 'Failed to load applications.')
        } finally {
            setAppsLoading(false)
        }
    }

    function validate(): boolean {
        const e: Partial<Record<keyof FormState, string>> = {}
        if (!form.title.trim())       e.title = 'Title is required.'
        if (!form.company.trim())     e.company = 'Company is required.'
        if (!form.location.trim())    e.location = 'Location is required.'
        if (!form.category.trim())    e.category = 'Category is required.'
        if (!form.description.trim()) e.description = 'Description is required.'
        setErrors(e)
        return Object.keys(e).length === 0
    }

    async function handleCreate(e: React.FormEvent) {
        e.preventDefault()
        setSubmitError('')
        setSubmitSuccess(false)
        if (!validate()) return
        setSubmitting(true)
        try {
            await createJob({ ...form, featured: Number(form.featured) } as Partial<Job>)
            setForm(EMPTY_FORM)
            setErrors({})
            setSubmitSuccess(true)
            refetch()
            setTimeout(() => setSubmitSuccess(false), 3000)
        } catch (err: unknown) {
            const apiErr = err as Error & { errors?: Record<string, string> }
            if (apiErr.errors) setErrors(apiErr.errors as typeof errors)
            else setSubmitError(apiErr.message || 'Failed to create job.')
        } finally {
            setSubmitting(false)
        }
    }

    async function handleDelete(id: number) {
        setDeletingId(id)
        try { await deleteJob(id); refetch() } catch { /* ignore */ }
        finally { setDeletingId(null); setConfirmDelete(null) }
    }

    const field = (key: keyof FormState, value: string) => setForm(p => ({ ...p, [key]: value }))

    const tabClass = (t: TabType) =>
        `px-5 py-2.5 text-sm font-semibold rounded-md transition-all ${
            tab === t ? 'bg-white text-[#4640DE] shadow-sm' : 'text-[#515B6F] hover:text-[#25324B]'
        }`

    return (
        <AdminLayout>
            <div className="flex gap-1 bg-[#EBEBEB] rounded-lg p-1 w-fit mb-8">
                <button className={tabClass('jobs')} onClick={() => setTab('jobs')}>All Jobs ({jobs.length})</button>
                <button className={tabClass('create')} onClick={() => setTab('create')}>+ Post New Job</button>
                <button className={tabClass('applications')} onClick={() => setTab('applications')}>Applications</button>
            </div>

            {tab === 'jobs' && (
                <div className="space-y-3">
                    {jobsLoading ? (
                        Array.from({ length: 4 }).map((_, i) => (
                            <div key={i} className="bg-white border border-[#D6DDEB] rounded-xl p-5 animate-pulse flex items-center gap-4">
                                <div className="w-10 h-10 bg-[#F1F2F4] rounded-xl" />
                                <div className="flex-1 space-y-2">
                                    <div className="w-1/3 h-4 bg-[#F1F2F4] rounded" />
                                    <div className="w-1/4 h-3 bg-[#F1F2F4] rounded" />
                                </div>
                            </div>
                        ))
                    ) : jobs.length === 0 ? (
                        <div className="text-center py-16 bg-white rounded-xl border border-[#D6DDEB]">
                            <p className="text-[#7C8493] mb-4">No jobs posted yet.</p>
                            <Button size="sm" onClick={() => setTab('create')}>Post your first job</Button>
                        </div>
                    ) : (
                        jobs.map(job => (
                            <div key={job.id} className="bg-white border border-[#D6DDEB] rounded-xl px-5 py-4 flex items-center gap-4">
                                <div
                                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm shrink-0"
                                    style={{ backgroundColor: job.logo_color || '#4640DE' }}
                                >
                                    {job.company.charAt(0)}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <Link to={`/jobs/${job.id}`} className="text-sm font-bold text-[#25324B] hover:text-[#4640DE] transition-colors truncate">
                                            {job.title}
                                        </Link>
                                        {job.featured === 1 && (
                                            <span className="text-xs bg-amber-50 text-amber-600 font-semibold px-2 py-0.5 rounded-full border border-amber-200">Featured</span>
                                        )}
                                    </div>
                                    <p className="text-xs text-[#7C8493] truncate">{job.company} &middot; {job.location}</p>
                                </div>
                                <div className="hidden md:flex items-center gap-2 shrink-0">
                                    <Badge label={job.category} />
                                    <Badge label={job.job_type} variant="jobtype" />
                                </div>
                                <div className="shrink-0 flex items-center gap-2">
                                    {confirmDelete === job.id ? (
                                        <>
                                            <button onClick={() => handleDelete(job.id)} disabled={deletingId === job.id}
                                                className="text-xs font-semibold text-white bg-red-500 px-3 py-1.5 rounded hover:bg-red-600 transition-colors disabled:opacity-60">
                                                {deletingId === job.id ? 'Deleting...' : 'Confirm'}
                                            </button>
                                            <button onClick={() => setConfirmDelete(null)}
                                                className="text-xs font-semibold text-[#7C8493] hover:text-[#25324B] px-3 py-1.5 rounded border border-[#D6DDEB]">
                                                Cancel
                                            </button>
                                        </>
                                    ) : (
                                        <button onClick={() => setConfirmDelete(job.id)}
                                            className="text-xs font-semibold text-red-500 hover:bg-red-50 px-3 py-1.5 rounded transition-colors">
                                            Delete
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}

            {tab === 'create' && (
                <div className="max-w-2xl">
                    <div className="bg-white border border-[#D6DDEB] rounded-2xl p-8">
                        <h2 className="text-lg font-bold text-[#25324B] mb-6">Post a New Job</h2>
                        {submitSuccess && (
                            <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-sm text-green-700 mb-6 flex items-center gap-2">
                                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Job posted successfully!
                            </div>
                        )}
                        {submitError && (
                            <div className="bg-red-50 border border-red-200 rounded px-4 py-3 text-sm text-red-600 mb-6">{submitError}</div>
                        )}
                        <form onSubmit={handleCreate} className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <Input label="Job Title *" placeholder="e.g. Senior UI Designer"
                                    value={form.title} onChange={e => field('title', e.target.value)} error={errors.title} />
                                <Input label="Company *" placeholder="e.g. Acme Corp"
                                    value={form.company} onChange={e => field('company', e.target.value)} error={errors.company} />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <Select label="Location *" placeholder="Select location"
                                    options={LOCATIONS.map(l => ({ value: l, label: l }))}
                                    value={form.location} onChange={e => field('location', e.target.value)} error={errors.location} />
                                <Select label="Category *" placeholder="Select category"
                                    options={CATEGORIES.map(c => ({ value: c, label: c }))}
                                    value={form.category} onChange={e => field('category', e.target.value)} error={errors.category} />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <Select label="Job Type" placeholder="Select type"
                                    options={JOB_TYPES.map(t => ({ value: t, label: t }))}
                                    value={form.job_type} onChange={e => field('job_type', e.target.value)} />
                                <Input label="Salary (optional)" placeholder="e.g. $80k-$100k"
                                    value={form.salary} onChange={e => field('salary', e.target.value)} />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <Input label="Logo Color (hex)" type="color"
                                    value={form.logo_color} onChange={e => field('logo_color', e.target.value)}
                                    className="h-11 cursor-pointer px-2" />
                                <Select label="Featured?" options={[{ value: '0', label: 'No' }, { value: '1', label: 'Yes' }]}
                                    value={form.featured} onChange={e => field('featured', e.target.value)} />
                            </div>
                            <div className="flex flex-col gap-1">
                                <label className="text-sm font-semibold text-[#25324B]">Description *</label>
                                <textarea rows={5} placeholder="Describe the role..."
                                    value={form.description} onChange={e => field('description', e.target.value)}
                                    className={`w-full border rounded-md px-4 py-3 text-sm text-[#25324B] placeholder:text-[#A8ADB7] focus:outline-none focus:ring-1 focus:ring-[#4640DE] focus:border-[#4640DE] transition resize-none ${errors.description ? 'border-red-400' : 'border-[#D6DDEB]'}`}
                                />
                                {errors.description && <p className="text-xs text-red-500">{errors.description}</p>}
                            </div>
                            <div className="flex gap-3 pt-2">
                                <Button type="submit" size="lg" loading={submitting} className="flex-1">Post Job</Button>
                                <Button type="button" variant="outline" size="lg" onClick={() => { setForm(EMPTY_FORM); setErrors({}) }}>Reset</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {tab === 'applications' && (
                <div>
                    <div className="flex items-center gap-4 mb-6">
                        <label className="text-sm font-semibold text-[#515B6F] shrink-0">Filter by job:</label>
                        <select
                            onChange={e => {
                                const val = e.target.value === '' ? undefined : Number(e.target.value)
                                loadApplications(val)
                            }}
                            className="border border-[#D6DDEB] rounded-md px-3 py-2 text-sm text-[#25324B] focus:outline-none focus:ring-1 focus:ring-[#4640DE]"
                        >
                            <option value="">All jobs</option>
                            {jobs.map(j => (
                                <option key={j.id} value={j.id}>{j.title} - {j.company}</option>
                            ))}
                        </select>
                        <span className="text-sm text-[#7C8493]">{applications.length} result{applications.length !== 1 ? 's' : ''}</span>
                    </div>

                    {appsLoading ? (
                        <div className="space-y-3">
                            {Array.from({ length: 4 }).map((_, i) => (
                                <div key={i} className="bg-white border border-[#D6DDEB] rounded-xl p-5 animate-pulse h-16" />
                            ))}
                        </div>
                    ) : appsError ? (
                        <div className="bg-red-50 border border-red-200 rounded-xl px-6 py-4 text-sm text-red-600">{appsError}</div>
                    ) : applications.length === 0 ? (
                        <div className="text-center py-16 bg-white rounded-xl border border-[#D6DDEB]">
                            <p className="text-[#7C8493]">No applications yet.</p>
                        </div>
                    ) : (
                        <div className="bg-white border border-[#D6DDEB] rounded-2xl overflow-hidden">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-[#D6DDEB] bg-[#F8F9FA]">
                                        {['Applicant', 'Email', 'Job', 'Resume', 'Applied', 'Cover Note'].map(h => (
                                            <th key={h} className="text-left text-xs font-semibold text-[#7C8493] px-5 py-3">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#F1F2F4]">
                                    {applications.map(app => (
                                        <tr key={app.id} className="hover:bg-[#FAFBFC] transition-colors">
                                            <td className="px-5 py-4 text-sm font-semibold text-[#25324B]">{app.name}</td>
                                            <td className="px-5 py-4 text-sm text-[#515B6F]">{app.email}</td>
                                            <td className="px-5 py-4 text-sm">
                                                <Link to={`/jobs/${app.job_id}`} className="text-[#4640DE] hover:underline font-medium">{app.job_title}</Link>
                                                <span className="text-[#7C8493] ml-1">&middot; {app.company}</span>
                                            </td>
                                            <td className="px-5 py-4">
                                                <a href={app.resume_link} target="_blank" rel="noreferrer"
                                                    className="text-[#4640DE] hover:underline text-xs font-semibold">View</a>
                                            </td>
                                            <td className="px-5 py-4 text-xs text-[#7C8493] whitespace-nowrap">
                                                {new Date(app.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                            </td>
                                            <td className="px-5 py-4 text-xs text-[#515B6F] max-w-[200px] truncate" title={app.cover_note}>
                                                {app.cover_note}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            )}
        </AdminLayout>
    )
}
