import { useNavigate } from 'react-router-dom'
import { clearToken, getStoredUser } from '../../../lib/auth'

export default function AdminHeader() {
    const navigate = useNavigate()
    const user = getStoredUser()

    function handleLogout() {
        clearToken()
        navigate('/login')
    }

    return (
        <div className="pb-6 border-b border-[#F1F2F4]">
            <div className="flex items-center justify-between">
                {/* Brand */}
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#4640DE] rounded-xl flex items-center justify-center shadow-[0_2px_8px_rgba(70,64,222,0.30)]">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <rect x="2.5" y="2.5" width="6" height="6" rx="1.2" fill="white" />
                            <rect x="11.5" y="2.5" width="6" height="6" rx="1.2" fill="white" />
                            <rect x="2.5" y="11.5" width="6" height="6" rx="1.2" fill="white" />
                            <rect x="11.5" y="11.5" width="6" height="6" rx="1.2" fill="white" />
                        </svg>
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="text-xl font-extrabold text-[#25324B] leading-tight tracking-tight">
                                QuickHire
                            </h1>
                            <span className="text-[10px] font-bold px-2 py-0.5 bg-[#EEF0FF] text-[#4640DE] rounded-full uppercase tracking-wide">
                                Admin
                            </span>
                        </div>
                        {user && (
                            <p className="text-xs text-[#9CA3AF] mt-0.5">{user.email}</p>
                        )}
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                    {/* Bell icon */}
                    <button className="w-9 h-9 flex items-center justify-center rounded-full border border-[#E5E7EB] text-[#6B7280] hover:border-[#4640DE] hover:text-[#4640DE] transition-colors">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M8 1.5a4.5 4.5 0 0 0-4.5 4.5v2.25L2 10v.5h12V10l-1.5-1.75V6A4.5 4.5 0 0 0 8 1.5Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
                            <path d="M6.5 12.5a1.5 1.5 0 0 0 3 0" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                        </svg>
                    </button>

                    {/* Post a job */}
                    <button
                        onClick={() => navigate('/admin#jobs')}
                        className="flex items-center gap-2 bg-[#4640DE] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#3730C0] transition-colors shadow-[0_2px_8px_rgba(70,64,222,0.25)]"
                    >
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M7 1v12M1 7h12" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
                        </svg>
                        Post a Job
                    </button>

                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        className="text-sm font-medium text-[#9CA3AF] hover:text-red-500 transition-colors flex items-center gap-1.5 px-1"
                        title="Logout"
                    >
                        <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
                            <path d="M5.5 7.5H12.5M12.5 7.5L10 5M12.5 7.5L10 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M8.5 4.5V3C8.5 2.72 8.28 2.5 8 2.5H2.5C2.22 2.5 2 2.72 2 3V12C2 12.28 2.22 12.5 2.5 12.5H8C8.28 12.5 8.5 12.28 8.5 12V10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                        </svg>
                        <span className="hidden sm:inline">Logout</span>
                    </button>
                </div>
            </div>
        </div>
    )
}
