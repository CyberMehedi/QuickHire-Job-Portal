import { useState, useEffect, type ReactNode } from 'react'
import AdminLayout, { type AdminView } from './AdminLayout'
import { getAdminJobs, getApplications, createJob, deleteJob, getAdminDashboard, isApiError } from '../../lib/api'
import type { DashboardData } from '../../lib/api'
import type { Job, ApplicationWithJob } from '../../types'
import { TrendingUp, TrendingDown, ChevronRight, CalendarDays, Trash2, X, Loader2, AlertCircle } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { getStoredUser } from '../../lib/auth'

// ── Breakdown color map ───────────────────────────────────────────────────────
const TYPE_COLORS: Record<string, string> = {
    'Full Time': '#4640DE',
    'Part Time': '#F0A500',
    'Internship': '#26CE9E',
    'Contract': '#FF6550',
    'Remote': '#56CDAD',
    'Part-Time': '#F0A500',
    'Full-Time': '#4640DE',
}
const FALLBACK_COLORS = ['#4640DE', '#F0A500', '#26CE9E', '#FF6550', '#56CDAD', '#7B61FF']
function typeColor(type: string, idx: number) {
    return TYPE_COLORS[type] ?? FALLBACK_COLORS[idx % FALLBACK_COLORS.length]
}

// ── Date helpers ─────────────────────────────────────────────────────────────
function getWeekRange(): { from: string; to: string } {
    const now = new Date()
    const day = now.getDay()
    const diff = day === 0 ? -6 : 1 - day
    const monday = new Date(now)
    monday.setDate(now.getDate() + diff)
    const sunday = new Date(monday)
    sunday.setDate(monday.getDate() + 6)
    const fmt = (d: Date) => d.toISOString().slice(0, 10)
    return { from: fmt(monday), to: fmt(sunday) }
}
function fmtDisplay(iso: string) {
    return new Date(iso + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function AdminPage() {
    const user = getStoredUser()
    const [view, setView] = useState<AdminView>('dashboard')
    const [showPostJobModal, setShowPostJobModal] = useState(false)

    // Dashboard data state
    const [dashData, setDashData] = useState<DashboardData | null>(null)
    const [dashLoading, setDashLoading] = useState(true)
    const [dashError, setDashError] = useState('')
    const { from: initFrom, to: initTo } = getWeekRange()
    const [dateFrom, setDateFrom] = useState(initFrom)
    const [dateTo, setDateTo] = useState(initTo)
    const [chartPeriod, setChartPeriod] = useState<'Week' | 'Month' | 'Year'>('Week')
    const [chartTab, setChartTab] = useState<'Overview' | 'Jobs View' | 'Jobs Applied'>('Overview')

    // Jobs and applications state
    const [jobs, setJobs] = useState<Job[]>([])
    const [applications, setApplications] = useState<ApplicationWithJob[]>([])
    const [jobsLoading, setJobsLoading] = useState(false)
    const [appsLoading, setAppsLoading] = useState(false)

    // Post Job modal form state
    const [postForm, setPostForm] = useState({
        title: '', company: '', location: '', category: '',
        description: '', job_type: 'Full-Time', salary: '',
    })
    const [posting, setPosting] = useState(false)
    const [postError, setPostError] = useState('')

    // ── Fetch dashboard data ──────────────────────────────────────────────────
    function loadDashboard(from: string, to: string, period: 'Week' | 'Month' | 'Year') {
        setDashLoading(true)
        setDashError('')
        getAdminDashboard({ from, to, group: period.toLowerCase() as 'week' | 'month' | 'year' })
            .then(res => setDashData(res.data))
            .catch(err => {
                if (isApiError(err)) {
                    const prefix = err.status ? `[${err.status}] ` : ''
                    const rawHint =
                        import.meta.env.DEV && err.raw
                            ? `\n\nServer: ${typeof err.raw === 'string' ? err.raw.slice(0, 300) : JSON.stringify(err.raw).slice(0, 300)}`
                            : ''
                    setDashError(`${prefix}${err.message}${rawHint}`)
                } else if (err instanceof Error) {
                    setDashError(err.message)
                } else {
                    setDashError('Failed to load dashboard data.')
                }
            })
            .finally(() => setDashLoading(false))
    }

    useEffect(() => {
        loadDashboard(dateFrom, dateTo, chartPeriod)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [dateFrom, dateTo, chartPeriod])

    // ── Load jobs for jobs view ───────────────────────────────────────────────
    useEffect(() => {
        if (view !== 'jobs') return
        setJobsLoading(true)
        getAdminJobs()
            .then(r => setJobs(r.data))
            .catch(() => { })
            .finally(() => setJobsLoading(false))
    }, [view])

    // ── Load applications for applicants view ─────────────────────────────────
    useEffect(() => {
        if (view !== 'applicants') return
        setAppsLoading(true)
        getApplications()
            .then(r => setApplications(r.data))
            .catch(() => { })
            .finally(() => setAppsLoading(false))
    }, [view])

    // ── Computed helpers ──────────────────────────────────────────────────────
    const hour = new Date().getHours()
    const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'
    const name = user?.name ?? 'Admin'
    const dateRange = `${fmtDisplay(dateFrom)} \u2013 ${fmtDisplay(dateTo)}`

    async function handlePostJob() {
        setPostError('')
        if (!postForm.title || !postForm.company || !postForm.location || !postForm.description) {
            setPostError('Please fill in all required fields.')
            return
        }
        setPosting(true)
        try {
            await createJob({
                title: postForm.title,
                company: postForm.company,
                location: postForm.location,
                category: postForm.category || 'General',
                description: postForm.description,
                job_type: postForm.job_type,
                salary: postForm.salary || undefined,
            })
            setShowPostJobModal(false)
            setPostForm({ title: '', company: '', location: '', category: '', description: '', job_type: 'Full-Time', salary: '' })
            getAdminJobs().then(r => setJobs(r.data)).catch(() => { })
            loadDashboard(dateFrom, dateTo, chartPeriod)
        } catch (e: unknown) {
            setPostError(e instanceof Error ? e.message : 'Failed to post job.')
        } finally {
            setPosting(false)
        }
    }

    async function handleDeleteJob(id: number) {
        if (!confirm('Delete this job?')) return
        try {
            await deleteJob(id)
            setJobs(prev => prev.filter(j => j.id !== id))
            loadDashboard(dateFrom, dateTo, chartPeriod)
        } catch {
            alert('Failed to delete job.')
        }
    }

    // ── View renderer ─────────────────────────────────────────────────────────
    function renderContent() {
        switch (view) {
            case 'jobs':
                return <JobsView jobs={jobs} loading={jobsLoading} onDelete={handleDeleteJob} />
            case 'applicants':
                return <ApplicantsView applications={applications} loading={appsLoading} />
            case 'messages':
            case 'company':
            case 'schedule':
            case 'settings':
            case 'help':
                return <PlaceholderView label={view.charAt(0).toUpperCase() + view.slice(1)} />
            default:
                return (
                    <DashboardView
                        greeting={greeting}
                        name={name}
                        dateRange={dateRange}
                        dateFrom={dateFrom}
                        dateTo={dateTo}
                        setDateFrom={setDateFrom}
                        setDateTo={setDateTo}
                        dashData={dashData}
                        dashLoading={dashLoading}
                        dashError={dashError}
                        onRetry={() => loadDashboard(dateFrom, dateTo, chartPeriod)}
                        chartPeriod={chartPeriod}
                        setChartPeriod={setChartPeriod}
                        chartTab={chartTab}
                        setChartTab={setChartTab}
                    />
                )
        }
    }

    return (
        <>
            <AdminLayout activeView={view} onNavChange={setView} onPostJob={() => setShowPostJobModal(true)}>
                {renderContent()}
            </AdminLayout>

            {/* Post Job Modal */}
            {showPostJobModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 p-7 relative">
                        <button
                            onClick={() => setShowPostJobModal(false)}
                            className="absolute top-4 right-4 text-[#A8ADB7] hover:text-[#25324B] transition-colors"
                        >
                            <X size={20} />
                        </button>
                        <h2 className="text-[18px] font-extrabold text-[#25324B] mb-5">Post a New Job</h2>

                        {postError && (
                            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 mb-4">{postError}</p>
                        )}

                        <div className="grid grid-cols-2 gap-4">
                            <FormField label="Job Title *" value={postForm.title}
                                onChange={v => setPostForm(p => ({ ...p, title: v }))} />
                            <FormField label="Company *" value={postForm.company}
                                onChange={v => setPostForm(p => ({ ...p, company: v }))} />
                            <FormField label="Location *" value={postForm.location}
                                onChange={v => setPostForm(p => ({ ...p, location: v }))} />
                            <FormField label="Category" value={postForm.category}
                                onChange={v => setPostForm(p => ({ ...p, category: v }))} placeholder="e.g. Engineering" />
                            <div className="col-span-2">
                                <label className="block text-[12px] font-semibold text-[#515B6F] mb-1.5">Job Type</label>
                                <select
                                    value={postForm.job_type}
                                    onChange={e => setPostForm(p => ({ ...p, job_type: e.target.value }))}
                                    className="w-full text-[13px] border border-[#D6DDEB] rounded-lg px-3 py-2.5 text-[#25324B] focus:outline-none focus:border-[#4640DE]"
                                >
                                    {['Full-Time', 'Part-Time', 'Contract', 'Internship', 'Remote'].map(t => (
                                        <option key={t}>{t}</option>
                                    ))}
                                </select>
                            </div>
                            <FormField label="Salary (optional)" value={postForm.salary}
                                onChange={v => setPostForm(p => ({ ...p, salary: v }))} placeholder="e.g. $80k-$100k" />
                            <div className="col-span-2">
                                <label className="block text-[12px] font-semibold text-[#515B6F] mb-1.5">Description *</label>
                                <textarea
                                    rows={4}
                                    value={postForm.description}
                                    onChange={e => setPostForm(p => ({ ...p, description: e.target.value }))}
                                    placeholder="Describe the role and requirements..."
                                    className="w-full text-[13px] border border-[#D6DDEB] rounded-lg px-3 py-2.5 text-[#25324B] focus:outline-none focus:border-[#4640DE] resize-none"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 mt-5">
                            <button
                                onClick={() => setShowPostJobModal(false)}
                                className="px-5 py-2.5 text-[13px] font-semibold border border-[#D6DDEB] rounded-lg text-[#515B6F] hover:border-[#4640DE] hover:text-[#4640DE] transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handlePostJob}
                                disabled={posting}
                                className="flex items-center gap-2 px-5 py-2.5 text-[13px] font-semibold bg-[#4640DE] text-white rounded-lg hover:bg-[#3730C0] transition-colors disabled:opacity-60"
                            >
                                {posting && <Loader2 size={14} className="animate-spin" />}
                                {posting ? 'Posting...' : 'Post Job'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

// ── FormField helper ──────────────────────────────────────────────────────────
function FormField({ label, value, onChange, placeholder }: {
    label: string; value: string; onChange: (v: string) => void; placeholder?: string
}) {
    return (
        <div>
            <label className="block text-[12px] font-semibold text-[#515B6F] mb-1.5">{label}</label>
            <input
                type="text"
                value={value}
                onChange={e => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full text-[13px] border border-[#D6DDEB] rounded-lg px-3 py-2.5 text-[#25324B] focus:outline-none focus:border-[#4640DE] placeholder:text-[#A8ADB7]"
            />
        </div>
    )
}

// ── Jobs view ─────────────────────────────────────────────────────────────────
function JobsView({ jobs, loading, onDelete }: { jobs: Job[]; loading: boolean; onDelete: (id: number) => void }) {
    return (
        <div className="p-8">
            <h1 className="text-[20px] font-extrabold text-[#25324B] mb-6">Job Listing</h1>
            {loading && <p className="text-[#A8ADB7] text-sm">Loading...</p>}
            {!loading && jobs.length === 0 && (
                <div className="bg-white border border-[#E4E5E8] rounded-xl p-10 text-center">
                    <p className="text-[#A8ADB7] text-sm">No jobs posted yet. Use "Post a job" to add one.</p>
                </div>
            )}
            {!loading && jobs.length > 0 && (
                <div className="bg-white rounded-xl border border-[#E4E5E8] overflow-hidden">
                    <table className="w-full text-[13px]">
                        <thead>
                            <tr className="border-b border-[#E4E5E8] bg-[#F4F5F7]">
                                <th className="text-left px-5 py-3 text-[#7C8493] font-semibold">Title</th>
                                <th className="text-left px-5 py-3 text-[#7C8493] font-semibold">Company</th>
                                <th className="text-left px-5 py-3 text-[#7C8493] font-semibold">Location</th>
                                <th className="text-left px-5 py-3 text-[#7C8493] font-semibold">Type</th>
                                <th className="text-left px-5 py-3 text-[#7C8493] font-semibold">Salary</th>
                                <th className="px-5 py-3" />
                            </tr>
                        </thead>
                        <tbody>
                            {jobs.map((j, i) => (
                                <tr key={j.id} className={`border-b border-[#F1F2F4] hover:bg-[#FAFAFA] transition-colors ${i === jobs.length - 1 ? 'border-b-0' : ''}`}>
                                    <td className="px-5 py-3.5 font-semibold text-[#25324B]">{j.title}</td>
                                    <td className="px-5 py-3.5 text-[#515B6F]">{j.company}</td>
                                    <td className="px-5 py-3.5 text-[#7C8493]">{j.location}</td>
                                    <td className="px-5 py-3.5">
                                        <span className="bg-[#EEF0FF] text-[#4640DE] text-[11px] font-semibold px-2.5 py-0.5 rounded-full">{j.job_type}</span>
                                    </td>
                                    <td className="px-5 py-3.5 text-[#7C8493]">{j.salary || '-'}</td>
                                    <td className="px-5 py-3.5 text-right">
                                        <button
                                            onClick={() => onDelete(j.id)}
                                            className="text-[#A8ADB7] hover:text-red-500 transition-colors"
                                            title="Delete job"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}

// ── Applicants view ───────────────────────────────────────────────────────────
function ApplicantsView({ applications, loading }: { applications: ApplicationWithJob[]; loading: boolean }) {
    return (
        <div className="p-8">
            <h1 className="text-[20px] font-extrabold text-[#25324B] mb-6">All Applicants</h1>
            {loading && <p className="text-[#A8ADB7] text-sm">Loading...</p>}
            {!loading && applications.length === 0 && (
                <div className="bg-white border border-[#E4E5E8] rounded-xl p-10 text-center">
                    <p className="text-[#A8ADB7] text-sm">No applications received yet.</p>
                </div>
            )}
            {!loading && applications.length > 0 && (
                <div className="bg-white rounded-xl border border-[#E4E5E8] overflow-hidden">
                    <table className="w-full text-[13px]">
                        <thead>
                            <tr className="border-b border-[#E4E5E8] bg-[#F4F5F7]">
                                <th className="text-left px-5 py-3 text-[#7C8493] font-semibold">Applicant</th>
                                <th className="text-left px-5 py-3 text-[#7C8493] font-semibold">Email</th>
                                <th className="text-left px-5 py-3 text-[#7C8493] font-semibold">Applied for</th>
                                <th className="text-left px-5 py-3 text-[#7C8493] font-semibold">Date</th>
                                <th className="text-left px-5 py-3 text-[#7C8493] font-semibold">Cover Letter</th>
                            </tr>
                        </thead>
                        <tbody>
                            {applications.map((a, i) => (
                                <tr key={a.id} className={`border-b border-[#F1F2F4] hover:bg-[#FAFAFA] transition-colors ${i === applications.length - 1 ? 'border-b-0' : ''}`}>
                                    <td className="px-5 py-3.5 font-semibold text-[#25324B]">{a.name}</td>
                                    <td className="px-5 py-3.5 text-[#515B6F]">{a.email}</td>
                                    <td className="px-5 py-3.5 text-[#7C8493]">{a.job_title ?? `Job #${a.job_id}`}</td>
                                    <td className="px-5 py-3.5 text-[#7C8493]">
                                        {a.created_at
                                            ? new Date(a.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
                                            : '-'}
                                    </td>
                                    <td className="px-5 py-3.5 text-[#7C8493] max-w-[200px] truncate" title={a.cover_note || ''}>
                                        {a.cover_note ? a.cover_note.slice(0, 60) + (a.cover_note.length > 60 ? '...' : '') : '-'}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    )
}

// ── Placeholder view ──────────────────────────────────────────────────────────
function PlaceholderView({ label }: { label: string }) {
    return (
        <div className="p-8 flex items-center justify-center min-h-[60vh]">
            <div className="text-center">
                <p className="text-[42px] font-extrabold text-[#E4E5E8] mb-3">{label}</p>
                <p className="text-[#A8ADB7] text-sm">This section is coming soon.</p>
            </div>
        </div>
    )
}

// ── BannerCard ────────────────────────────────────────────────────────────────
function BannerCard({ value, label, bg }: { value: string; label: string; bg: string }) {
    return (
        <div className={`${bg} rounded-xl px-6 py-5 flex items-center justify-between min-h-[80px]`}>
            <div className="flex items-center gap-4">
                <span className="text-[40px] font-extrabold text-white leading-none tracking-tight">{value}</span>
                <span className="text-[13px] font-semibold text-white/90 leading-snug max-w-[110px]">{label}</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0 ml-2">
                <ChevronRight size={16} className="text-white" strokeWidth={2.5} />
            </div>
        </div>
    )
}

// ── MiniStat ──────────────────────────────────────────────────────────────────
function MiniStat({ label, value, up, accentBg, icon }: {
    label: string; value: string; up: boolean; accentBg: string; icon: ReactNode
}) {
    return (
        <div className="border border-[#E4E5E8] rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
                <p className="text-[12px] text-[#7C8493] font-medium">{label}</p>
                <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ background: accentBg }}>{icon}</div>
            </div>
            <p className="text-[24px] font-extrabold text-[#25324B] leading-none mb-1.5">{value}</p>
            <p className={`text-[11.5px] font-semibold flex items-center gap-1 ${up ? 'text-emerald-500' : 'text-red-500'}`}>
                {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                This period
            </p>
        </div>
    )
}

// ── Dashboard view ────────────────────────────────────────────────────────────
function DashboardView({
    greeting, name, dateRange,
    dateFrom, dateTo, setDateFrom, setDateTo,
    dashData, dashLoading, dashError, onRetry,
    chartPeriod, setChartPeriod, chartTab, setChartTab,
}: {
    greeting: string
    name: string
    dateRange: string
    dateFrom: string
    dateTo: string
    setDateFrom: (v: string) => void
    setDateTo: (v: string) => void
    dashData: DashboardData | null
    dashLoading: boolean
    dashError: string
    onRetry: () => void
    chartPeriod: 'Week' | 'Month' | 'Year'
    setChartPeriod: (p: 'Week' | 'Month' | 'Year') => void
    chartTab: 'Overview' | 'Jobs View' | 'Jobs Applied'
    setChartTab: (t: 'Overview' | 'Jobs View' | 'Jobs Applied') => void
}) {
    const cards = dashData?.cards
    const stats = dashData?.jobStatistics
    const jobOpen = dashData?.jobOpen
    const summary = dashData?.applicantsSummary

    const chartEntries = stats
        ? stats.labels.map((label, i) => ({ label, views: stats.views[i] ?? 0, applied: stats.applied[i] ?? 0 }))
        : []

    const totalViews = stats?.views.reduce((a, b) => a + b, 0) ?? 0
    const totalApplied = stats?.applied.reduce((a, b) => a + b, 0) ?? 0
    const byType = summary?.byType ?? []
    const breakTotal = byType.reduce((s, b) => s + b.count, 0) || 1

    function Skel({ w, h, cls = '' }: { w: string; h: string; cls?: string }) {
        return <div className={`bg-[#E4E5E8] animate-pulse rounded-lg ${cls}`} style={{ width: w, height: h }} />
    }

    return (
        <div className="p-8 min-h-full">
            {/* Greeting row */}
            <div className="flex items-start justify-between mb-7">
                <div>
                    <h1 className="text-[22px] font-extrabold text-[#25324B] leading-tight">
                        {greeting}, {name}
                    </h1>
                    <p className="text-[13px] text-[#7C8493] mt-1">
                        Here is your job listings statistic report from {dateRange}.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <input
                        type="date"
                        value={dateFrom}
                        onChange={e => setDateFrom(e.target.value)}
                        className="border border-[#D6DDEB] rounded-lg px-3 py-2 text-[12px] text-[#515B6F] focus:outline-none focus:border-[#4640DE]"
                    />
                    <span className="text-[#A8ADB7] text-sm">-</span>
                    <input
                        type="date"
                        value={dateTo}
                        onChange={e => setDateTo(e.target.value)}
                        className="border border-[#D6DDEB] rounded-lg px-3 py-2 text-[12px] text-[#515B6F] focus:outline-none focus:border-[#4640DE]"
                    />
                    <button className="flex items-center gap-1.5 border border-[#D6DDEB] rounded-lg px-3 py-2 text-[12px] text-[#515B6F] hover:border-[#4640DE] hover:text-[#4640DE] transition-colors bg-white">
                        <CalendarDays size={14} />
                    </button>
                </div>
            </div>

            {/* Error state */}
            {dashError && (
                <div className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-xl px-5 py-4 mb-6">
                    <AlertCircle size={18} className="text-red-500 shrink-0" />
                    <p className="text-[13px] text-red-700 flex-1 whitespace-pre-line">{dashError}</p>
                    <button
                        onClick={onRetry}
                        className="text-[12px] font-semibold text-white bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded-lg transition-colors"
                    >
                        Retry
                    </button>
                </div>
            )}

            {/* 3 Stat banner cards */}
            <div className="grid grid-cols-3 gap-5 mb-6">
                {dashLoading ? (
                    <>
                        <div className="bg-[#4640DE] rounded-xl px-6 py-5 min-h-[80px] animate-pulse opacity-40" />
                        <div className="bg-[#26A86E] rounded-xl px-6 py-5 min-h-[80px] animate-pulse opacity-40" />
                        <div className="bg-[#56CDAD] rounded-xl px-6 py-5 min-h-[80px] animate-pulse opacity-40" />
                    </>
                ) : (
                    <>
                        <BannerCard value={String(cards?.newCandidates ?? 0)} label="New candidates to review" bg="bg-[#4640DE]" />
                        <BannerCard value={String(cards?.scheduleToday ?? 0)} label="Schedule for today" bg="bg-[#26A86E]" />
                        <BannerCard value={String(cards?.messagesReceived ?? 0)} label="Messages received" bg="bg-[#56CDAD]" />
                    </>
                )}
            </div>

            {/* Main two-column grid */}
            <div className="grid grid-cols-[1fr_300px] gap-5">

                {/* Left: Job statistics */}
                <div className="bg-white rounded-xl border border-[#E4E5E8] p-6">
                    <div className="flex items-start justify-between mb-1">
                        <div>
                            <h2 className="text-[15px] font-bold text-[#25324B]">Job statistics</h2>
                            <p className="text-[11.5px] text-[#A8ADB7] mt-0.5">Showing statistics for {dateRange}</p>
                        </div>
                        <div className="flex gap-1.5">
                            {(['Week', 'Month', 'Year'] as const).map(p => (
                                <button
                                    key={p}
                                    onClick={() => setChartPeriod(p)}
                                    className={`text-[12px] font-medium px-3 py-1 rounded-lg border transition-colors ${chartPeriod === p
                                        ? 'border-[#4640DE] text-[#4640DE] bg-[#F0F1FF]'
                                        : 'border-[#E4E5E8] text-[#7C8493] hover:border-[#4640DE] hover:text-[#4640DE]'
                                        }`}
                                >
                                    {p}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex gap-5 border-b border-[#E4E5E8] mb-5 mt-3">
                        {(['Overview', 'Jobs View', 'Jobs Applied'] as const).map(t => (
                            <button
                                key={t}
                                onClick={() => setChartTab(t)}
                                className={`text-[13px] font-medium pb-2.5 border-b-2 transition-colors -mb-[1px] ${chartTab === t
                                    ? 'border-[#4640DE] text-[#25324B] font-semibold'
                                    : 'border-transparent text-[#7C8493] hover:text-[#25324B]'
                                    }`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>

                    {dashLoading ? (
                        <div className="h-[200px] flex items-end gap-2 px-2">
                            {[55, 80, 140, 95, 65, 110, 70].map((h, i) => (
                                <div key={i} className="flex-1 bg-[#E4E5E8] rounded-t-lg animate-pulse" style={{ height: h }} />
                            ))}
                        </div>
                    ) : (
                        <div className="flex gap-5">
                            <div className="flex-1">
                                <ResponsiveContainer width="100%" height={195}>
                                    <BarChart
                                        data={chartEntries}
                                        barCategoryGap="30%"
                                        barGap={3}
                                        margin={{ top: 5, right: 0, left: -25, bottom: 0 }}
                                    >
                                        <XAxis
                                            dataKey="label"
                                            tick={{ fontSize: 11, fill: '#A8ADB7' }}
                                            axisLine={false}
                                            tickLine={false}
                                        />
                                        <YAxis
                                            tick={{ fontSize: 11, fill: '#A8ADB7' }}
                                            axisLine={false}
                                            tickLine={false}
                                            allowDecimals={false}
                                        />
                                        <Tooltip
                                            contentStyle={{
                                                background: '#25324B',
                                                border: 'none',
                                                borderRadius: 8,
                                                padding: '8px 12px',
                                            }}
                                            labelStyle={{ color: '#fff', fontSize: 11, marginBottom: 4 }}
                                            itemStyle={{ color: '#fff', fontSize: 11 }}
                                            cursor={{ fill: 'rgba(70,64,222,0.06)' }}
                                        />
                                        {(chartTab === 'Overview' || chartTab === 'Jobs View') && (
                                            <Bar dataKey="views" name="Job Views" fill="#E89B50" radius={[4, 4, 0, 0]} maxBarSize={20} />
                                        )}
                                        {(chartTab === 'Overview' || chartTab === 'Jobs Applied') && (
                                            <Bar dataKey="applied" name="Job Applied" fill="#4640DE" radius={[4, 4, 0, 0]} maxBarSize={20} />
                                        )}
                                    </BarChart>
                                </ResponsiveContainer>
                                <div className="flex gap-5 mt-1">
                                    {(chartTab === 'Overview' || chartTab === 'Jobs View') && (
                                        <span className="flex items-center gap-1.5 text-[12px] text-[#515B6F]">
                                            <span className="w-3 h-3 rounded-sm bg-[#E89B50] inline-block" />Job View
                                        </span>
                                    )}
                                    {(chartTab === 'Overview' || chartTab === 'Jobs Applied') && (
                                        <span className="flex items-center gap-1.5 text-[12px] text-[#515B6F]">
                                            <span className="w-3 h-3 rounded-sm bg-[#4640DE] inline-block" />Job Applied
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Side stat cards */}
                            <div className="flex flex-col gap-3 w-[152px] shrink-0">
                                <MiniStat
                                    label="Job Views"
                                    value={totalViews.toLocaleString()}
                                    up={true}
                                    accentBg="#FEF3E0"
                                    icon={
                                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                            <path d="M2 9c0 0 3.5-5.5 7-5.5S16 9 16 9s-3.5 5.5-7 5.5S2 9 2 9Z" stroke="#E89B50" strokeWidth="1.3" />
                                            <circle cx="9" cy="9" r="2.2" stroke="#E89B50" strokeWidth="1.3" />
                                        </svg>
                                    }
                                />
                                <MiniStat
                                    label="Job Applied"
                                    value={totalApplied.toLocaleString()}
                                    up={true}
                                    accentBg="#EEF0FF"
                                    icon={
                                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                            <rect x="3.5" y="2" width="11" height="14" rx="1.5" stroke="#4640DE" strokeWidth="1.3" />
                                            <path d="M6 6h6M6 9h6M6 12h4" stroke="#4640DE" strokeWidth="1.3" strokeLinecap="round" />
                                        </svg>
                                    }
                                />
                            </div>
                        </div>
                    )}
                </div>

                {/* Right column */}
                <div className="flex flex-col gap-5">
                    {/* Job Open */}
                    <div className="bg-white rounded-xl border border-[#E4E5E8] p-5">
                        <p className="text-[13px] font-bold text-[#25324B] mb-3">Job Open</p>
                        {dashLoading ? (
                            <div className="space-y-3">
                                <Skel w="60%" h="44px" />
                                {[1, 2, 3].map(i => <Skel key={i} w="100%" h="32px" />)}
                            </div>
                        ) : (
                            <>
                                <div className="flex items-baseline gap-2 mb-4">
                                    <span className="text-[46px] font-extrabold text-[#25324B] leading-none">{jobOpen?.count ?? 0}</span>
                                    <span className="text-[13px] text-[#7C8493] font-medium">Jobs Opened</span>
                                </div>
                                <div className="space-y-2.5">
                                    {(jobOpen?.latest ?? []).map(j => (
                                        <div key={j.id} className="flex items-center gap-2.5">
                                            <div
                                                className="w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-white text-[10px] font-extrabold"
                                                style={{ background: j.logo_color || '#4640DE' }}
                                            >
                                                {j.company.charAt(0).toUpperCase()}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-[12px] font-semibold text-[#25324B] truncate leading-tight">{j.title}</p>
                                                <p className="text-[11px] text-[#A8ADB7] truncate">{j.company}</p>
                                            </div>
                                            <span className="text-[10px] font-medium text-[#7C8493] bg-[#F4F5F7] px-2 py-0.5 rounded-full whitespace-nowrap shrink-0">
                                                {j.job_type}
                                            </span>
                                        </div>
                                    ))}
                                    {(jobOpen?.latest ?? []).length === 0 && (
                                        <p className="text-[12px] text-[#A8ADB7]">No open positions yet.</p>
                                    )}
                                </div>
                            </>
                        )}
                    </div>

                    {/* Applicants Summary */}
                    <div className="bg-white rounded-xl border border-[#E4E5E8] p-5 flex-1">
                        <p className="text-[13px] font-bold text-[#25324B] mb-3">Applicants Summary</p>
                        {dashLoading ? (
                            <div className="space-y-3">
                                <Skel w="50%" h="44px" />
                                <Skel w="100%" h="10px" cls="rounded-full" />
                                {[1, 2, 3, 4].map(i => <Skel key={i} w="80%" h="16px" />)}
                            </div>
                        ) : (
                            <>
                                <div className="flex items-baseline gap-2 mb-4">
                                    <span className="text-[46px] font-extrabold text-[#25324B] leading-none">{summary?.total ?? 0}</span>
                                    <span className="text-[13px] text-[#7C8493] font-medium">Applicants</span>
                                </div>
                                {byType.length > 0 && (
                                    <>
                                        <div className="flex h-2.5 rounded-full overflow-hidden mb-4" style={{ gap: '2px' }}>
                                            {byType.map((b, i) => (
                                                <div
                                                    key={b.type}
                                                    title={`${b.type}: ${b.count}`}
                                                    style={{
                                                        background: typeColor(b.type, i),
                                                        width: `${(b.count / breakTotal) * 100}%`,
                                                        borderRadius: '999px',
                                                    }}
                                                />
                                            ))}
                                        </div>
                                        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                                            {byType.map((b, i) => (
                                                <div key={b.type} className="flex items-center gap-1.5">
                                                    <span
                                                        className="w-2.5 h-2.5 rounded-sm shrink-0"
                                                        style={{ background: typeColor(b.type, i) }}
                                                    />
                                                    <span className="text-[11px] text-[#515B6F] font-medium truncate">
                                                        {b.type} : <span className="text-[#25324B] font-bold">{b.count}</span>
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}
                                {byType.length === 0 && (
                                    <p className="text-[12px] text-[#A8ADB7]">No applicants in this range.</p>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
