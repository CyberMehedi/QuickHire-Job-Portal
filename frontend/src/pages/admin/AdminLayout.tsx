import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'
import {
    LayoutDashboard, MessageSquare, Building2, Users,
    Briefcase, CalendarDays, Settings, HelpCircle,
    Bell, ChevronDown, Plus, LogOut,
} from 'lucide-react'
import { clearToken, getStoredUser } from '../../lib/auth'

export type AdminView = 'dashboard' | 'messages' | 'company' | 'applicants' | 'jobs' | 'schedule' | 'settings' | 'help'

interface NavItem {
    icon: LucideIcon
    label: string
    view: AdminView
    badge?: number
}

const MAIN_NAV: NavItem[] = [
    { icon: LayoutDashboard, label: 'Dashboard', view: 'dashboard' },
    { icon: MessageSquare, label: 'Messages', view: 'messages', badge: 1 },
    { icon: Building2, label: 'Company Profile', view: 'company' },
    { icon: Users, label: 'All Applicants', view: 'applicants' },
    { icon: Briefcase, label: 'Job Listing', view: 'jobs' },
    { icon: CalendarDays, label: 'My Schedule', view: 'schedule' },
]

const SETTINGS_NAV: NavItem[] = [
    { icon: Settings, label: 'Settings', view: 'settings' },
    { icon: HelpCircle, label: 'Help Center', view: 'help' },
]

interface AdminLayoutProps {
    children: ReactNode
    activeView: AdminView
    onNavChange: (view: AdminView) => void
    onPostJob: () => void
}

export default function AdminLayout({ children, activeView, onNavChange, onPostJob }: AdminLayoutProps) {
    const navigate = useNavigate()
    const user = getStoredUser()

    function handleLogout() {
        clearToken()
        navigate('/login')
    }

    function NavButton({ icon: Icon, label, view, badge }: NavItem) {
        const active = activeView === view
        return (
            <li>
                <button
                    onClick={() => onNavChange(view)}
                    className={`w-full flex items-center gap-3 px-3 py-[9px] rounded-lg text-[13px] font-medium transition-colors cursor-pointer select-none text-left ${active
                            ? 'bg-[#EEEEFF] text-[#4640DE] font-semibold'
                            : 'text-[#515B6F] hover:bg-[#F5F6FA] hover:text-[#25324B]'
                        }`}
                >
                    <Icon size={17} className="shrink-0" />
                    <span className="flex-1">{label}</span>
                    {badge !== undefined && (
                        <span className="text-[10px] font-bold bg-[#4640DE] text-white w-[18px] h-[18px] rounded-full flex items-center justify-center leading-none">
                            {badge}
                        </span>
                    )}
                </button>
            </li>
        )
    }

    return (
        <div className="flex h-screen bg-[#F4F5F7] overflow-hidden" style={{ fontFamily: "'Inter', 'Epilogue', system-ui, sans-serif" }}>

            {/* ── Sidebar ──────────────────────────────────────────────── */}
            <aside className="w-[210px] shrink-0 bg-white flex flex-col border-r border-[#E4E5E8] z-10">
                {/* Logo */}
                <div className="flex items-center gap-2.5 px-5 h-[60px] border-b border-[#F1F2F4] shrink-0">
                    <div className="w-8 h-8 rounded-full bg-[#4640DE] flex items-center justify-center shadow-sm">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <circle cx="5" cy="5" r="2.4" fill="white" />
                            <circle cx="11" cy="5" r="2.4" fill="white" />
                            <circle cx="5" cy="11" r="2.4" fill="white" />
                            <circle cx="11" cy="11" r="2.4" fill="white" />
                        </svg>
                    </div>
                    <span className="text-[15px] font-extrabold text-[#25324B] tracking-tight select-none">
                        QuickHire
                    </span>
                </div>

                {/* Nav */}
                <nav className="flex-1 px-3 py-4 overflow-y-auto flex flex-col">
                    <ul className="space-y-0.5">
                        {MAIN_NAV.map(item => <NavButton key={item.view} {...item} />)}
                    </ul>

                    <div className="mt-6 mb-2 px-3">
                        <p className="text-[10px] font-bold text-[#A8ADB7] uppercase tracking-[0.08em]">Settings</p>
                    </div>

                    <ul className="space-y-0.5">
                        {SETTINGS_NAV.map(item => <NavButton key={item.view} {...item} />)}
                    </ul>

                    {/* Logout */}
                    <div className="mt-auto pt-4 border-t border-[#F1F2F4]">
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-3 px-3 py-[9px] rounded-lg text-[13px] font-medium text-[#EF4444] hover:bg-red-50 transition-colors"
                        >
                            <LogOut size={17} className="shrink-0" />
                            <span>Log Out</span>
                        </button>
                    </div>
                </nav>
            </aside>

            {/* ── Right shell ──────────────────────────────────────────── */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Top bar */}
                <header className="h-[60px] shrink-0 bg-white border-b border-[#E4E5E8] px-8 flex items-center justify-between z-10">
                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-[#1A7A4A] flex items-center justify-center text-white overflow-hidden shrink-0">
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M3.5 17.5V9L10 3.5l6.5 5.5v8.5" stroke="white" strokeWidth="1.4" strokeLinejoin="round" />
                                <rect x="7" y="12" width="2.5" height="5.5" rx="0.5" fill="white" />
                                <rect x="10.5" y="12" width="2.5" height="5.5" rx="0.5" fill="white" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-[10px] text-[#A8ADB7] font-medium leading-none">Company</p>
                            <p className="text-[13.5px] font-bold text-[#25324B] leading-tight mt-0.5 flex items-center gap-1">
                                {user?.name ?? 'Admin'}
                                <ChevronDown size={13} className="text-[#A8ADB7]" strokeWidth={2.5} />
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="relative w-9 h-9 flex items-center justify-center rounded-full border border-[#E4E5E8] text-[#6B7280] hover:border-[#4640DE] hover:text-[#4640DE] transition-colors">
                            <Bell size={17} />
                            <span className="absolute top-[8px] right-[8px] w-2 h-2 bg-red-500 rounded-full border-[1.5px] border-white" />
                        </button>
                        <button
                            onClick={onPostJob}
                            className="flex items-center gap-2 bg-[#4640DE] text-white text-[13px] font-semibold px-4 py-[9px] rounded-lg hover:bg-[#3730C0] transition-colors shadow-[0_2px_8px_rgba(70,64,222,0.30)]"
                        >
                            <Plus size={14} strokeWidth={2.5} />
                            Post a job
                        </button>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    )
}