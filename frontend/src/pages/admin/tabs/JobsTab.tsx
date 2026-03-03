import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ListRow from '../../../components/ui/ListRow'
import { getAdminJobs, getApplications, createJob, deleteJob } from '../../../lib/api'
import type { Job, ApplicationWithJob } from '../../../types'

interface JobWithCount extends Job {
    applicationsCount: number
}

export default function JobsTab() {
    const [jobs, setJobs] = useState<JobWithCount[]>([])
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const [confirmDelete, setConfirmDelete] = useState<number | null>(null)
    const [deletingId, setDeletingId] = useState<number | null>(null)

    // create form
    const [form, setForm] = useState({ title: '', company: '', location: '', category: '', description: '', job_type: 'Full Time', salary: '', logo_color: '#4640DE' })
    const [submitting, setSubmitting] = useState(false)
    const [successMsg, setSuccessMsg] = useState('')

    useEffect(() => { load() }, [])

    async function load() {
        setLoading(true)
        try {
            const [jobsRes, appsRes] = await Promise.all([getAdminJobs(), getApplications()])
            const countMap: Record<number, number> = {}
                ; (appsRes.data as ApplicationWithJob[]).forEach(a => {
                    countMap[a.job_id] = (countMap[a.job_id] || 0) + 1
                })
            setJobs(jobsRes.data.map(j => ({ ...j, applicationsCount: countMap[j.id] || 0 })))
        } catch { /* ignore */ }
        finally { setLoading(false) }
    }

    async function handleCreate(e: React.FormEvent) {
        e.preventDefault()
        setSubmitting(true)
        try {
            await createJob(form as Partial<Job>)
            setSuccessMsg('Job posted!')
            setForm({ title: '', company: '', location: '', category: '', description: '', job_type: 'Full Time', salary: '', logo_color: '#4640DE' })
            setShowForm(false)
            load()
            setTimeout(() => setSuccessMsg(''), 3000)
        } catch { /* ignore */ }
        finally { setSubmitting(false) }
    }

    async function handleDelete(id: number) {
        setDeletingId(id)
        try { await deleteJob(id); setJobs(j => j.filter(x => x.id !== id)) } catch { /* ignore */ }
        finally { setDeletingId(null); setConfirmDelete(null) }
    }

    const inp = 'w-full border border-[#E5E7EB] rounded-lg px-3 py-2.5 text-sm text-[#25324B] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[#4640DE] focus:border-[#4640DE]'

    // deterministic color from job id
    function jobColor(id: number) {
        const palette = ['#4640DE', '#26C6DA', '#FF8C42', '#A855F7', '#10B981', '#F43F5E', '#6366F1', '#F59E0B']
        return palette[id % palette.length]
    }

    return (
        <div>
            {/* Section header */}
            <div className="mb-5 flex items-start justify-between">
                <div>
                    <h2 className="text-base font-bold text-[#25324B]">
                        {loading ? 'Jobs' : `${jobs.length} Open Position${jobs.length !== 1 ? 's' : ''}`}
                    </h2>
                    <p className="text-xs text-[#9CA3AF] mt-0.5">Manage your active job listings.</p>
                </div>
                <button
                    onClick={() => setShowForm(v => !v)}
                    className={`flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg transition-colors ${showForm
                        ? 'bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]'
                        : 'bg-[#EEF0FF] text-[#4640DE] hover:bg-[#4640DE] hover:text-white'
                        }`}
                >
                    {showForm ? (
                        <><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg> Cancel</>
                    ) : (
                        <><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg> Post a Job</>
                    )}
                </button>
            </div>

            {successMsg && (
                <div className="mb-4 bg-green-50 border border-green-200 rounded-xl px-4 py-2.5 text-sm text-green-700">{successMsg}</div>
            )}

            {/* inline create form */}
            {showForm && (
                <form onSubmit={handleCreate} className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-5 mb-5 space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                        <input className={inp} placeholder="Job title *" required value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
                        <input className={inp} placeholder="Company *" required value={form.company} onChange={e => setForm(p => ({ ...p, company: e.target.value }))} />
                        <input className={inp} placeholder="Location *" required value={form.location} onChange={e => setForm(p => ({ ...p, location: e.target.value }))} />
                        <input className={inp} placeholder="Category *" required value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))} />
                        <input className={inp} placeholder="Salary (optional)" value={form.salary} onChange={e => setForm(p => ({ ...p, salary: e.target.value }))} />
                        <select className={inp} value={form.job_type} onChange={e => setForm(p => ({ ...p, job_type: e.target.value }))}>
                            {['Full Time', 'Part Time', 'Contract', 'Freelance', 'Internship'].map(t => <option key={t}>{t}</option>)}
                        </select>
                    </div>
                    <textarea className={`${inp} resize-none`} rows={3} placeholder="Description *" required value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} />
                    <button type="submit" disabled={submitting} className="bg-[#4640DE] text-white text-sm font-semibold px-6 py-2.5 rounded-lg hover:bg-[#3730C0] disabled:opacity-60 transition-colors">
                        {submitting ? 'Posting…' : 'Post Job'}
                    </button>
                </form>
            )}

            {/* job rows */}
            <div className="space-y-2.5">
                {loading ? (
                    Array.from({ length: 4 }).map((_, i) => <ListRow key={i} left={null} right={null} loading />)
                ) : jobs.length === 0 ? (
                    <p className="text-center py-10 text-sm text-[#9CA3AF]">No jobs found. Post your first job above.</p>
                ) : (
                    jobs.map(job => (
                        <ListRow
                            key={job.id}
                            accentColor={jobColor(job.id)}
                            left={
                                <div>
                                    <div className="flex items-center gap-2">
                                        <Link to={`/jobs/${job.id}`} className="text-sm font-bold text-[#25324B] hover:text-[#4640DE] transition-colors">
                                            {job.title}
                                        </Link>
                                        <span className="hidden sm:inline text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#F0F4FF] text-[#4640DE] whitespace-nowrap">
                                            {job.job_type}
                                        </span>
                                    </div>
                                    <p className="text-xs text-[#9CA3AF] mt-0.5">{job.company} · {job.location}</p>
                                </div>
                            }
                            right={
                                <div className="flex items-center gap-3">
                                    <span className="text-sm font-semibold text-[#4640DE]">
                                        {job.applicationsCount} {job.applicationsCount === 1 ? 'app' : 'apps'}
                                    </span>
                                    {confirmDelete === job.id ? (
                                        <div className="flex gap-1.5">
                                            <button onClick={() => handleDelete(job.id)} disabled={deletingId === job.id}
                                                className="text-xs font-semibold text-white bg-red-500 px-2.5 py-1 rounded hover:bg-red-600 disabled:opacity-60">
                                                {deletingId === job.id ? '…' : 'Delete'}
                                            </button>
                                            <button onClick={() => setConfirmDelete(null)} className="text-xs text-[#9CA3AF] hover:text-[#6B7280] px-2 py-1 rounded border border-[#E5E7EB]">
                                                Cancel
                                            </button>
                                        </div>
                                    ) : (
                                        <button onClick={() => setConfirmDelete(job.id)} className="text-xs text-red-400 hover:text-red-600 transition-colors">
                                            ✕
                                        </button>
                                    )}
                                </div>
                            }
                        />
                    ))
                )}
            </div>
        </div>
    )
}
