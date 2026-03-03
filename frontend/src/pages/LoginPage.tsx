import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login, isApiError } from '../lib/api'
import { setToken, storeUser } from '../lib/auth'

export default function LoginPage() {
    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    async function handleSubmit(e: FormEvent) {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            const res = await login({ email, password })
            setToken(res.token)
            storeUser(res.user)
            navigate('/admin')
        } catch (err: unknown) {
            if (isApiError(err)) {
                setError(err.message || 'Login failed.')
            } else if (err instanceof Error) {
                setError(err.message)
            } else {
                setError('Login failed.')
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="flex justify-center mb-8">
                    <Link to="/" className="flex items-center gap-2">
                        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                            <circle cx="18" cy="18" r="18" fill="#4640DE" />
                            <circle cx="18" cy="18" r="10.5" fill="none" stroke="white" strokeWidth="2" />
                            <circle cx="18" cy="18" r="4" fill="white" />
                        </svg>
                        <span className="text-xl font-bold text-[#25324B]">QuickHire</span>
                    </Link>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-[#D6DDEB] p-8">
                    <h1 className="text-2xl font-bold text-[#25324B] mb-1">Welcome back!</h1>
                    <p className="text-sm text-[#7C8493] mb-6">Sign in to your admin account</p>

                    {error && (
                        <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-[#515B6F] mb-1.5">
                                Email Address
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="admin@quickhire.com"
                                required
                                className="w-full border border-[#D6DDEB] rounded-md px-4 py-3 text-sm text-[#25324B] placeholder:text-[#A8ADB7] focus:outline-none focus:border-[#4640DE] focus:ring-1 focus:ring-[#4640DE]"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-[#515B6F] mb-1.5">
                                Password
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                required
                                className="w-full border border-[#D6DDEB] rounded-md px-4 py-3 text-sm text-[#25324B] placeholder:text-[#A8ADB7] focus:outline-none focus:border-[#4640DE] focus:ring-1 focus:ring-[#4640DE]"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#4640DE] hover:bg-[#3730C0] disabled:opacity-60 text-white font-semibold py-3 rounded-md transition-colors text-sm mt-2"
                        >
                            {loading ? 'Signing in…' : 'Sign In'}
                        </button>
                    </form>

                    <p className="text-center text-sm text-[#7C8493] mt-6">
                        Don't have an account?{' '}
                        <Link to="/signup" className="text-[#4640DE] font-semibold hover:underline">
                            Sign Up
                        </Link>
                    </p>
                </div>

                <p className="text-center text-xs text-[#A8ADB7] mt-6">
                    <Link to="/" className="hover:text-[#4640DE]">← Back to homepage</Link>
                </p>
            </div>
        </div>
    )
}
