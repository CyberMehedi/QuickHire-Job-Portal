import { useNavigate } from 'react-router-dom'

// â”€â”€ Mini bar-chart data mirrors the admin dashboard â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const BARS = [
    { views: 52, applied: 35 },
    { views: 43, applied: 55 },
    { views: 94, applied: 17 },  // Wed â€“ tallest with tooltip
    { views: 61, applied: 44 },
    { views: 39, applied: 28 },
    { views: 56, applied: 38 },
    { views: 33, applied: 22 },
]
const BAR_MAX = 94
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

export default function CTASection() {
    const navigate = useNavigate()

    return (
        <section className="bg-white py-16 lg:py-24">
            <div className="w-full max-w-7xl mx-auto px-4">

                {/* â”€â”€ Angled purple slab â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
                <div
                    className="relative text-white overflow-visible"
                    style={{
                        background: '#4640DE',
                        clipPath: 'polygon(0% 14%, 11% 0%, 100% 0%, 100% 86%, 89% 100%, 0% 100%)',
                        minHeight: '420px',
                    }}
                >
                    <div className="grid grid-cols-1 lg:grid-cols-[42%_58%] items-center h-full min-h-[420px]">

                        {/* â”€â”€ Left copy â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
                        <div className="px-16 lg:px-20 py-16 lg:py-20">
                            <h2
                                className="font-extrabold text-white leading-none mb-5"
                                style={{ fontSize: 'clamp(40px, 5vw, 64px)', lineHeight: 1.05 }}
                            >
                                Start posting<br />jobs today
                            </h2>
                            <p
                                className="mb-10"
                                style={{ color: 'rgba(255,255,255,0.80)', fontSize: '16px', lineHeight: 1.65 }}
                            >
                                Start posting jobs for only $10.
                            </p>
                            <button
                                onClick={() => navigate('/signup')}
                                className="inline-block bg-white font-bold text-sm px-8 py-3.5 rounded-md transition-colors"
                                style={{ color: '#4640DE', boxShadow: '0 4px 14px rgba(0,0,0,0.15)' }}
                                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = '#F0F1FF' }}
                                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = '#ffffff' }}
                            >
                                Sign Up For Free
                            </button>
                        </div>

                        {/* â”€â”€ Right â€“ mini dashboard mockup â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
                        <div className="hidden lg:flex items-center justify-end pr-10 py-8">
                            <div
                                className="relative bg-white rounded-xl overflow-hidden"
                                style={{
                                    width: '100%',
                                    maxWidth: '600px',
                                    boxShadow: '0 30px 80px rgba(0,0,0,0.30)',
                                    fontSize: '10px',
                                }}
                            >
                                {/* â”€â”€ Shell: sidebar + main â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
                                <div className="flex" style={{ height: '310px' }}>

                                    {/* Sidebar */}
                                    <div className="shrink-0 border-r border-[#EDEEF0] flex flex-col" style={{ width: '110px', background: '#fff' }}>
                                        {/* Logo */}
                                        <div className="flex items-center gap-1.5 px-3 py-3 border-b border-[#F1F2F4]">
                                            <div className="w-5 h-5 rounded-full bg-[#4640DE] flex items-center justify-center shrink-0">
                                                <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
                                                    <circle cx="3" cy="3" r="1.3" fill="white" />
                                                    <circle cx="7" cy="3" r="1.3" fill="white" />
                                                    <circle cx="3" cy="7" r="1.3" fill="white" />
                                                    <circle cx="7" cy="7" r="1.3" fill="white" />
                                                </svg>
                                            </div>
                                            <span className="font-extrabold text-[#25324B]" style={{ fontSize: '9px' }}>QuickHire</span>
                                        </div>
                                        {/* Nav items */}
                                        <div className="flex-1 px-2 py-2 space-y-0.5">
                                            {[
                                                { label: 'Dashboard', active: true },
                                                { label: 'Messages', active: false, badge: true },
                                                { label: 'Company Profile', active: false },
                                                { label: 'All Applicants', active: false },
                                                { label: 'Job Listing', active: false },
                                                { label: 'My Schedule', active: false },
                                            ].map(n => (
                                                <div
                                                    key={n.label}
                                                    className="flex items-center gap-1.5 px-2 py-1.5 rounded"
                                                    style={{ background: n.active ? '#EEEEFF' : 'transparent' }}
                                                >
                                                    <div className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: n.active ? '#4640DE' : '#D1D5DB' }} />
                                                    <span style={{ fontSize: '8px', color: n.active ? '#4640DE' : '#6B7280', fontWeight: n.active ? 700 : 400 }}>
                                                        {n.label}
                                                    </span>
                                                    {n.badge && (
                                                        <span className="ml-auto text-white rounded-full flex items-center justify-center" style={{ background: '#4640DE', fontSize: '6px', width: '12px', height: '12px' }}>1</span>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                        {/* Settings label */}
                                        <div className="px-4 pb-1" style={{ color: '#A8ADB7', fontSize: '7px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Settings</div>
                                        <div className="px-2 pb-2 space-y-0.5">
                                            {['Settings', 'Help Center'].map(s => (
                                                <div key={s} className="flex items-center gap-1.5 px-2 py-1.5">
                                                    <div className="w-2.5 h-2.5 rounded-sm bg-[#D1D5DB] shrink-0" />
                                                    <span style={{ fontSize: '8px', color: '#6B7280' }}>{s}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Main area */}
                                    <div className="flex-1 flex flex-col overflow-hidden" style={{ background: '#F4F5F7' }}>

                                        {/* Top bar */}
                                        <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-[#E4E5E8] shrink-0">
                                            <div className="flex items-center gap-1.5">
                                                <div className="w-5 h-5 rounded-full bg-[#1A7A4A] flex items-center justify-center shrink-0">
                                                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                                                        <path d="M1.5 9V4.5L5 1.5l3.5 3V9" stroke="white" strokeWidth="0.9" strokeLinejoin="round" />
                                                    </svg>
                                                </div>
                                                <div>
                                                    <p style={{ fontSize: '6px', color: '#A8ADB7' }}>Company</p>
                                                    <p style={{ fontSize: '8px', color: '#25324B', fontWeight: 700 }}>Nomad â–¾</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-1.5">
                                                <div className="w-5 h-5 rounded-full border border-[#E4E5E8] flex items-center justify-center">
                                                    <svg width="9" height="9" viewBox="0 0 14 14" fill="none">
                                                        <path d="M7 1a4 4 0 0 1 4 4c0 2-1 3.5-1 5H4c0-1.5-1-3-1-5a4 4 0 0 1 4-4Z" stroke="#6B7280" strokeWidth="1.1" />
                                                        <path d="M5.5 11.5a1.5 1.5 0 0 0 3 0" stroke="#6B7280" strokeWidth="1.1" strokeLinecap="round" />
                                                    </svg>
                                                </div>
                                                <div className="flex items-center gap-0.5 bg-[#4640DE] text-white rounded px-2 py-1" style={{ fontSize: '8px', fontWeight: 700 }}>
                                                    <svg width="7" height="7" viewBox="0 0 10 10" fill="none"><path d="M5 1v8M1 5h8" stroke="white" strokeWidth="1.5" strokeLinecap="round" /></svg>
                                                    Post a job
                                                </div>
                                            </div>
                                        </div>

                                        {/* Dashboard body */}
                                        <div className="flex-1 overflow-hidden px-4 py-3 space-y-3">

                                            {/* Greeting */}
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <p style={{ fontSize: '10px', color: '#25324B', fontWeight: 800 }}>Good morning, Maria</p>
                                                    <p style={{ fontSize: '7px', color: '#7C8493' }}>Here is your job listings statistic report from Jul 19 â€“ Jul 25</p>
                                                </div>
                                                <div className="flex items-center gap-1 border border-[#D6DDEB] rounded px-1.5 py-1">
                                                    <span style={{ fontSize: '7px', color: '#515B6F' }}>Jul 19 â€“ Jul 25</span>
                                                    <svg width="8" height="8" viewBox="0 0 14 14" fill="none"><rect x="2" y="3" width="10" height="9" rx="1.5" stroke="#6B7280" strokeWidth="1.2" /><path d="M5 2v2M9 2v2M2 6h10" stroke="#6B7280" strokeWidth="1.2" strokeLinecap="round" /></svg>
                                                </div>
                                            </div>

                                            {/* 3 banner cards */}
                                            <div className="grid grid-cols-3 gap-1.5">
                                                {[
                                                    { val: '76', label: 'New candidates to review', bg: '#4640DE' },
                                                    { val: '3', label: 'Schedule for today', bg: '#26A86E' },
                                                    { val: '24', label: 'Messages received', bg: '#56CDAD' },
                                                ].map(c => (
                                                    <div key={c.val} className="flex items-center justify-between px-2 py-2 rounded" style={{ background: c.bg }}>
                                                        <div className="flex items-center gap-1.5">
                                                            <span style={{ fontSize: '12px', fontWeight: 800, color: '#fff', lineHeight: 1 }}>{c.val}</span>
                                                            <span style={{ fontSize: '6.5px', color: 'rgba(255,255,255,0.85)', maxWidth: '40px', lineHeight: 1.3 }}>{c.label}</span>
                                                        </div>
                                                        <svg width="8" height="8" viewBox="0 0 14 14" fill="none"><path d="M5 3l4 4-4 4" stroke="rgba(255,255,255,0.8)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* Chart row */}
                                            <div className="grid gap-1.5" style={{ gridTemplateColumns: '1fr 80px' }}>

                                                {/* Chart card */}
                                                <div className="bg-white rounded p-2.5">
                                                    <div className="flex items-start justify-between mb-1.5">
                                                        <div>
                                                            <p style={{ fontSize: '8px', fontWeight: 700, color: '#25324B' }}>Job statistics</p>
                                                            <p style={{ fontSize: '6px', color: '#A8ADB7' }}>Showing Jobstatistic Jul 19â€“25</p>
                                                        </div>
                                                        <div className="flex gap-0.5">
                                                            {['Week', 'Month', 'Year'].map((p, i) => (
                                                                <span key={p} className="px-1 py-0.5 rounded" style={{ fontSize: '6px', fontWeight: 600, background: i === 0 ? '#F0F1FF' : 'transparent', color: i === 0 ? '#4640DE' : '#7C8493', border: `1px solid ${i === 0 ? '#4640DE' : '#E4E5E8'}` }}>{p}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    {/* Tabs */}
                                                    <div className="flex gap-2 border-b border-[#E4E5E8] mb-2">
                                                        {['Overview', 'Jobs View', 'Jobs Applied'].map((t, i) => (
                                                            <span key={t} style={{ fontSize: '7px', fontWeight: i === 0 ? 700 : 400, color: i === 0 ? '#25324B' : '#7C8493', paddingBottom: '4px', borderBottom: i === 0 ? '1.5px solid #4640DE' : '1.5px solid transparent', marginBottom: '-1px' }}>{t}</span>
                                                        ))}
                                                    </div>
                                                    {/* Bars + side stats */}
                                                    <div className="flex gap-2">
                                                        <div className="flex-1">
                                                            <div className="flex items-end gap-1" style={{ height: '64px' }}>
                                                                {BARS.map((b, i) => {
                                                                    const vH = Math.round((b.views / BAR_MAX) * 60)
                                                                    const aH = Math.round((b.applied / BAR_MAX) * 60)
                                                                    const isWed = i === 2
                                                                    return (
                                                                        <div key={i} className="flex-1 flex flex-col items-center relative">
                                                                            {isWed && (
                                                                                <div className="absolute -top-5 left-1/2 -translate-x-1/2 flex flex-col items-start rounded px-1 py-0.5 z-10 whitespace-nowrap" style={{ background: '#25324B', fontSize: '5.5px', color: '#fff', gap: '1px' }}>
                                                                                    <span className="flex items-center gap-0.5"><span style={{ width: 4, height: 4, background: '#E89B50', borderRadius: 1, display: 'inline-block' }} />{b.views}</span>
                                                                                    <span className="flex items-center gap-0.5"><span style={{ width: 4, height: 4, background: '#4640DE', borderRadius: 1, display: 'inline-block' }} />{b.applied}</span>
                                                                                </div>
                                                                            )}
                                                                            <div className="flex items-end w-full" style={{ gap: '1px' }}>
                                                                                <div style={{ flex: 1, height: `${vH}px`, background: '#E89B50', borderRadius: '2px 2px 0 0' }} />
                                                                                <div style={{ flex: 1, height: `${aH}px`, background: '#4640DE', borderRadius: '2px 2px 0 0' }} />
                                                                            </div>
                                                                        </div>
                                                                    )
                                                                })}
                                                            </div>
                                                            <div className="flex gap-1 mt-1">
                                                                {DAYS.map(d => <div key={d} className="flex-1 text-center" style={{ fontSize: '5.5px', color: '#A8ADB7' }}>{d}</div>)}
                                                            </div>
                                                            <div className="flex gap-2 mt-1">
                                                                <span className="flex items-center gap-0.5" style={{ fontSize: '6px', color: '#515B6F' }}><span style={{ width: 6, height: 6, background: '#E89B50', borderRadius: 1, display: 'inline-block' }} />Job View</span>
                                                                <span className="flex items-center gap-0.5" style={{ fontSize: '6px', color: '#515B6F' }}><span style={{ width: 6, height: 6, background: '#4640DE', borderRadius: 1, display: 'inline-block' }} />Job Applied</span>
                                                            </div>
                                                        </div>
                                                        {/* Side stats */}
                                                        <div className="flex flex-col gap-1.5 shrink-0" style={{ width: '56px' }}>
                                                            {[
                                                                { label: 'Job Views', value: '2,342', trend: '+6.4%', up: true, bg: '#FEF3E0', dot: '#E89B50' },
                                                                { label: 'Job Applied', value: '654', trend: '-0.5%', up: false, bg: '#EEF0FF', dot: '#4640DE' },
                                                            ].map(s => (
                                                                <div key={s.label} className="border border-[#E4E5E8] rounded p-1.5">
                                                                    <div className="flex items-center justify-between mb-0.5">
                                                                        <span style={{ fontSize: '6px', color: '#7C8493' }}>{s.label}</span>
                                                                        <div className="w-3.5 h-3.5 rounded-full flex items-center justify-center" style={{ background: s.bg }}>
                                                                            <span style={{ width: 5, height: 5, background: s.dot, borderRadius: '50%', display: 'inline-block' }} />
                                                                        </div>
                                                                    </div>
                                                                    <p style={{ fontSize: '10px', fontWeight: 800, color: '#25324B', lineHeight: 1 }}>{s.value}</p>
                                                                    <p style={{ fontSize: '5.5px', color: s.up ? '#10B981' : '#EF4444', fontWeight: 600, marginTop: 2 }}>
                                                                        {s.up ? 'â–²' : 'â–¼'} This Week {s.trend}
                                                                    </p>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Right column: Job Open + Applicants Summary */}
                                                <div className="flex flex-col gap-1.5">
                                                    {/* Job Open */}
                                                    <div className="bg-white rounded p-2">
                                                        <p style={{ fontSize: '7px', fontWeight: 700, color: '#25324B', marginBottom: 3 }}>Job Open</p>
                                                        <div className="flex items-baseline gap-1 mb-2">
                                                            <span style={{ fontSize: '18px', fontWeight: 800, color: '#25324B', lineHeight: 1 }}>12</span>
                                                            <span style={{ fontSize: '6px', color: '#7C8493' }}>Jobs Opened</span>
                                                        </div>
                                                        <div className="space-y-1">
                                                            {[
                                                                { title: 'UI Designer', co: 'Twitter', color: '#1DA1F2', type: 'Full Time' },
                                                                { title: 'Mktg Mgr', co: 'Stripe', color: '#6772E5', type: 'Part Time' },
                                                            ].map(j => (
                                                                <div key={j.title} className="flex items-center gap-1">
                                                                    <div className="rounded shrink-0 flex items-center justify-center text-white" style={{ width: 12, height: 12, background: j.color, fontSize: '5px', fontWeight: 800 }}>{j.co[0]}</div>
                                                                    <div className="flex-1 min-w-0">
                                                                        <p style={{ fontSize: '6px', fontWeight: 600, color: '#25324B' }} className="truncate">{j.title}</p>
                                                                        <p style={{ fontSize: '5px', color: '#A8ADB7' }}>{j.co}</p>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    {/* Applicants Summary */}
                                                    <div className="bg-white rounded p-2 flex-1">
                                                        <p style={{ fontSize: '7px', fontWeight: 700, color: '#25324B', marginBottom: 3 }}>Applicants Summary</p>
                                                        <div className="flex items-baseline gap-1 mb-2">
                                                            <span style={{ fontSize: '18px', fontWeight: 800, color: '#25324B', lineHeight: 1 }}>67</span>
                                                            <span style={{ fontSize: '6px', color: '#7C8493' }}>Applicants</span>
                                                        </div>
                                                        {/* Stacked bar */}
                                                        <div className="flex rounded-full overflow-hidden mb-1.5" style={{ height: 5, gap: 1 }}>
                                                            {([['#4640DE', 45], ['#F0A500', 32], ['#26CE9E', 24], ['#FF6550', 30], ['#56CDAD', 22]] as [string, number][]).map(([c, w], i) => (
                                                                <div key={i} style={{ background: c, width: `${(w / 153) * 100}%`, borderRadius: 999 }} />
                                                            ))}
                                                        </div>
                                                        <div className="grid grid-cols-2 gap-x-1 gap-y-0.5">
                                                            {([
                                                                ['Full Time', '#4640DE', 45],
                                                                ['Internship', '#F0A500', 32],
                                                                ['Part-Time', '#26CE9E', 24],
                                                                ['Contract', '#FF6550', 30],
                                                                ['Remote', '#56CDAD', 22],
                                                            ] as [string, string, number][]).map(([l, c, n]) => (
                                                                <div key={l} className="flex items-center gap-0.5">
                                                                    <span style={{ width: 5, height: 5, background: c, borderRadius: 1, display: 'inline-block', flexShrink: 0 }} />
                                                                    <span style={{ fontSize: '5.5px', color: '#515B6F' }} className="truncate">{l} : <b>{n}</b></span>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>

                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
