import type { ReactNode } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { clearToken, getStoredUser } from '../../lib/auth'

const navItems = [
    {
        to: '/admin',
        label: 'Dashboard',
        icon: (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="1" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
                <rect x="11" y="1" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
                <rect x="1" y="11" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
                <rect x="11" y="11" width="6" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
            </svg>
        ),
    },
]

interface Props {
    children: ReactNode
}

export default function AdminLayout({ children }: Props) {
    const navigate = useNavigate()
    const user = getStoredUser()

    function handleLogout() {
        clearToken()
        navigate('/login')
    }

    return (
        <div className="flex min-h-screen bg-[#F1F2F4]">
            {/* ── Sidebar ─────────────────────────────────────────────────────── */}
            <aside className="w-60 shrink-0 bg-white border-r border-[#D6DDEB] flex flex-col">
                {/* Logo */}
                <div className="h-16 flex items-center px-6 border-b border-[#D6DDEB]">
                    <NavLink to="/" className="flex items-center gap-2">
                        <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
                            <circle cx="18" cy="18" r="18" fill="#4640DE" />
                            <circle cx="18" cy="18" r="10.5" fill="none" stroke="white" strokeWidth="2" />
                            <circle cx="18" cy="18" r="4" fill="white" />
                        </svg>
                        <span className="text-base font-bold text-[#25324B]">QuickHire</span>
                    </NavLink>
                </div>

                {/* Nav links */}
                <nav className="flex-1 px-4 py-6 space-y-1">
                    {navItems.map(item => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${isActive
                                    ? 'bg-[#F0EFFE] text-[#4640DE]'
                                    : 'text-[#515B6F] hover:bg-[#F8F9FA] hover:text-[#25324B]'
                                }`
                            }
                        >
                            {item.icon}
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                {/* Logout */}
                <div className="px-4 py-6 border-t border-[#D6DDEB]">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-3 py-2.5 rounded-md text-sm font-medium text-[#515B6F] hover:bg-red-50 hover:text-red-600 transition-colors"
                    >
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                            <path d="M6.75 9H15.75M15.75 9L13.5 6.75M15.75 9L13.5 11.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M11.25 5.25V3.75C11.25 3.336 10.914 3 10.5 3H3C2.586 3 2.25 3.336 2.25 3.75V14.25C2.25 14.664 2.586 15 3 15H10.5C10.914 15 11.25 14.664 11.25 14.25V12.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                        Logout
                    </button>
                </div>
            </aside>

            {/* ── Main area ─────────────────────────────────────────────────── */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Top bar */}
                <header className="h-16 bg-white border-b border-[#D6DDEB] flex items-center justify-between px-8 shrink-0">
                    <h2 className="text-lg font-semibold text-[#25324B]">Admin Dashboard</h2>
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#4640DE] flex items-center justify-center text-white text-xs font-bold">
                            {user?.name?.charAt(0).toUpperCase() ?? 'A'}
                        </div>
                        <span className="text-sm font-medium text-[#25324B]">{user?.name ?? 'Admin'}</span>
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 p-8 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    )
}
