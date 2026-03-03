import { Link, useNavigate, useLocation } from 'react-router-dom'

export default function Navbar() {
    const navigate = useNavigate()
    const location = useLocation()

    const isActive = (path: string) =>
        location.pathname === path || location.pathname.startsWith(path + '/')

    return (
        <header className="w-full bg-white" style={{ borderBottom: '1px solid #E8ECF0' }}>
            <div
                className="container-main flex items-center justify-between"
                style={{ height: '80px' }}
            >
                {/* Left: Logo + Nav links */}
                <div className="flex items-center" style={{ gap: '40px' }}>
                    <Link to="/" className="flex items-center shrink-0" style={{ gap: '10px' }}>
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                            <circle cx="20" cy="20" r="20" fill="#4640DE" />
                            <circle cx="20" cy="20" r="10.5" stroke="white" strokeWidth="2" fill="none" />
                            <circle cx="20" cy="20" r="3.5" fill="white" />
                            <line x1="20" y1="9.5" x2="20" y2="6.5" stroke="white" strokeWidth="2" strokeLinecap="round" />
                            <line x1="20" y1="33.5" x2="20" y2="30.5" stroke="white" strokeWidth="2" strokeLinecap="round" />
                            <line x1="9.5" y1="20" x2="6.5" y2="20" stroke="white" strokeWidth="2" strokeLinecap="round" />
                            <line x1="33.5" y1="20" x2="30.5" y2="20" stroke="white" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        <span
                            className="font-bold text-[#25324B]"
                            style={{ fontSize: '20px', letterSpacing: '-0.02em' }}
                        >
                            QuickHire
                        </span>
                    </Link>

                    <nav className="hidden md:flex items-center" style={{ gap: '32px' }}>
                        <Link
                            to="/jobs"
                            className="transition-colors"
                            style={{
                                fontSize: '14px',
                                fontWeight: 500,
                                color: isActive('/jobs') ? '#4640DE' : '#515B6F',
                            }}
                        >
                            Find Jobs
                        </Link>
                        <a
                            href="#categories"
                            className="transition-colors"
                            style={{ fontSize: '14px', fontWeight: 500, color: '#515B6F' }}
                        >
                            Browse Companies
                        </a>
                    </nav>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center" style={{ gap: '20px' }}>
                    <button
                        onClick={() => navigate('/admin')}
                        className="hidden md:inline transition-colors"
                        style={{
                            fontSize: '14px',
                            fontWeight: 600,
                            color: '#4640DE',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            padding: 0,
                        }}
                    >
                        Login
                    </button>
                    <button
                        onClick={() => navigate('/admin')}
                        className="text-white font-semibold transition-colors"
                        style={{
                            fontSize: '14px',
                            background: '#4640DE',
                            padding: '10px 20px',
                            borderRadius: '6px',
                            border: 'none',
                            cursor: 'pointer',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.background = '#3530C4' }}
                        onMouseLeave={e => { e.currentTarget.style.background = '#4640DE' }}
                    >
                        Sign Up
                    </button>
                </div>
            </div>
        </header>
    )
}
