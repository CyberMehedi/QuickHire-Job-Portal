import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const LOCATIONS = [
    'Florence, Italy',
    'New York, USA',
    'Remote',
    'San Francisco, USA',
    'London, UK',
    'Toronto, CA',
]

const POPULAR = ['UI Designer', 'UX Researcher', 'Android', 'Admin']

export default function Hero() {
    const [query, setQuery] = useState('')
    const [location, setLocation] = useState('Florence, Italy')
    const navigate = useNavigate()

    function handleSearch(e: React.FormEvent) {
        e.preventDefault()
        const params = new URLSearchParams()
        if (query) params.set('q', query)
        if (location) params.set('location', location)
        navigate(`/jobs?${params.toString()}`)
    }

    return (
        <>
            {/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
                HERO SECTION
                Full lavender bg. Left: text. Right: photo + geometric lines.
                Bottom-right: white diagonal triangle overlay for section cut.
            â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
            <section
                className="relative overflow-hidden w-full"
                style={{ background: '#EEF0FF', minHeight: '620px' }}
            >

                {/* â”€â”€ Faint geometric outline rectangles (right half, behind image) */}
                <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute"
                    style={{
                        top: 0,
                        right: 0,
                        width: '56%',
                        height: '100%',
                    }}
                    viewBox="0 0 560 620"
                    fill="none"
                    preserveAspectRatio="xMidYMid slice"
                >
                    {/* top-right pair */}
                    <rect x="245" y="24" width="260" height="260" rx="12" stroke="#818CF8" strokeWidth="1.2" opacity="0.22" />
                    <rect x="290" y="68" width="260" height="260" rx="12" stroke="#818CF8" strokeWidth="1.2" opacity="0.13" />
                    {/* bottom-right pair */}
                    <rect x="20" y="325" width="230" height="230" rx="12" stroke="#818CF8" strokeWidth="1.2" opacity="0.18" />
                    <rect x="65" y="370" width="230" height="230" rx="12" stroke="#818CF8" strokeWidth="1.2" opacity="0.10" />
                </svg>

                {/* â”€â”€ Hero image â€“ flush right, full height */}
                <div
                    aria-hidden="true"
                    className="hidden lg:block absolute top-0 right-0 h-full"
                    style={{ width: '50%', zIndex: 1 }}
                >
                    <img
                        src="/hero.jpeg"
                        alt="Job seeker"
                        className="absolute inset-0 w-full h-full object-cover"
                        style={{ objectPosition: 'center top' }}
                    />
                </div>

                {/* â”€â”€ White diagonal cut at bottom-right corner */}
                <div
                    aria-hidden="true"
                    className="hidden lg:block absolute bottom-0 right-0 pointer-events-none"
                    style={{
                        width: '340px',
                        height: '140px',
                        background: '#ffffff',
                        clipPath: 'polygon(100% 0, 100% 100%, 0% 100%)',
                        zIndex: 2,
                    }}
                />

                {/* â”€â”€ Main content container */}
                <div
                    className="container-main relative"
                    style={{ zIndex: 3, minHeight: '620px', display: 'flex', alignItems: 'center' }}
                >
                    {/* Left column â€” 55% width */}
                    <div style={{ width: '55%', paddingTop: '112px', paddingBottom: '96px' }}>

                        {/* â”€â”€ Heading */}
                        <h1
                            className="font-extrabold text-[#25324B] tracking-tight"
                            style={{ fontSize: '64px', lineHeight: '1.08', marginBottom: '24px' }}
                        >
                            Discover
                            <br />
                            more than
                            <br />
                            <span
                                className="relative inline-block"
                                style={{ color: '#3B82F6' }}
                            >
                                5000+ Jobs
                                {/* Thin wavy hand-drawn underline */}
                                <svg
                                    aria-hidden="true"
                                    className="absolute w-full"
                                    style={{ bottom: '-12px', left: 0 }}
                                    viewBox="0 0 320 18"
                                    fill="none"
                                    preserveAspectRatio="none"
                                >
                                    <path
                                        d="M2 14 C 20 7, 48 4, 80 10 C 110 15, 132 5, 160 11 C 188 16, 214 6, 244 12 C 268 16, 295 8, 318 12"
                                        stroke="#3B82F6"
                                        strokeWidth="2.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        fill="none"
                                        opacity="0.85"
                                    />
                                </svg>
                            </span>
                        </h1>

                        {/* â”€â”€ Paragraph */}
                        <p
                            className="text-[#515B6F]"
                            style={{
                                fontSize: '15px',
                                lineHeight: '1.7',
                                maxWidth: '420px',
                                marginBottom: '40px',
                            }}
                        >
                            Great platform for the job seeker that searching for
                            new career heights and passionate about startups.
                        </p>

                        {/* â”€â”€ Search bar */}
                        <form
                            onSubmit={handleSearch}
                            className="flex items-center overflow-hidden"
                            style={{
                                maxWidth: '640px',
                                height: '56px',
                                background: '#ffffff',
                                border: '1px solid #E5E7EB',
                                borderRadius: '12px',
                                boxShadow: '0 4px 20px rgba(0,0,0,0.07)',
                                marginBottom: '20px',
                            }}
                        >
                            {/* Keyword input */}
                            <div
                                className="flex items-center flex-1 gap-2.5 h-full"
                                style={{ padding: '0 18px' }}
                            >
                                {/* Search icon */}
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" className="shrink-0">
                                    <circle cx="11" cy="11" r="8" />
                                    <path d="M21 21l-4.35-4.35" />
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Job title or keyword"
                                    value={query}
                                    onChange={e => setQuery(e.target.value)}
                                    className="flex-1 min-w-0 bg-transparent outline-none text-[#25324B]"
                                    style={{ fontSize: '14px' }}
                                />
                            </div>

                            {/* Vertical divider */}
                            <div
                                className="shrink-0 self-stretch"
                                style={{ width: '1px', background: '#E5E7EB', margin: '10px 0' }}
                            />

                            {/* Location select */}
                            <div
                                className="flex items-center flex-1 gap-2.5 h-full relative min-w-0"
                                style={{ padding: '0 18px 0 16px' }}
                            >
                                {/* Pin icon */}
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                                    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1118 0z" />
                                    <circle cx="12" cy="10" r="3" />
                                </svg>
                                <select
                                    value={location}
                                    onChange={e => setLocation(e.target.value)}
                                    className="flex-1 min-w-0 h-full bg-transparent outline-none appearance-none cursor-pointer text-[#25324B]"
                                    style={{ fontSize: '14px', paddingRight: '24px' }}
                                >
                                    {LOCATIONS.map(loc => (
                                        <option key={loc}>{loc}</option>
                                    ))}
                                </select>
                                {/* Chevron */}
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="2.5" strokeLinecap="round" className="absolute right-3 pointer-events-none shrink-0">
                                    <path d="M6 9l6 6 6-6" />
                                </svg>
                            </div>

                            {/* Submit button â€“ right corners rounded to match container */}
                            <button
                                type="submit"
                                className="shrink-0 h-full text-white font-semibold transition-colors"
                                style={{
                                    background: '#4640DE',
                                    padding: '0 28px',
                                    fontSize: '14px',
                                    borderRadius: '0 10px 10px 0',
                                    whiteSpace: 'nowrap',
                                }}
                                onMouseEnter={e => { e.currentTarget.style.background = '#3530C4' }}
                                onMouseLeave={e => { e.currentTarget.style.background = '#4640DE' }}
                            >
                                Search my job
                            </button>
                        </form>

                        {/* â”€â”€ Popular roles */}
                        <div className="flex flex-wrap items-center gap-x-1 gap-y-1" style={{ fontSize: '14px' }}>
                            <span className="font-semibold text-[#25324B]" style={{ marginRight: '4px' }}>
                                Popular :
                            </span>
                            {POPULAR.map((role, i) => (
                                <span key={role} className="inline-flex items-center">
                                    <button
                                        onClick={() => navigate(`/jobs?q=${encodeURIComponent(role)}`)}
                                        className="text-[#515B6F] hover:text-[#4640DE] transition-colors"
                                    >
                                        {role}
                                    </button>
                                    {i < POPULAR.length - 1 && (
                                        <span className="text-[#515B6F] ml-0.5">,</span>
                                    )}
                                </span>
                            ))}
                        </div>

                    </div>
                    {/* end left col */}

                </div>
                {/* end container */}

                {/* Mobile image fallback */}
                <div className="lg:hidden w-full">
                    <img
                        src="/hero.jpeg"
                        alt="Job seeker"
                        className="w-full object-cover object-top"
                        style={{ maxHeight: '400px' }}
                    />
                </div>

            </section>
        </>
    )
}
