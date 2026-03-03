import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { signup } from '../lib/api'
import { setToken, storeUser } from '../lib/auth'

export default function SignupPage() {
    const navigate = useNavigate()

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirm, setConfirm] = useState('')
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
    const [globalError, setGlobalError] = useState('')
    const [loading, setLoading] = useState(false)

    async function handleSubmit(e: FormEvent) {
        e.preventDefault()
        setFieldErrors({})
        setGlobalError('')

        if (password !== confirm) {
            setFieldErrors({ confirm: 'Passwords do not match.' })
            return
        }

        setLoading(true)
        try {
            const res = await signup({ name, email, password })
            setToken(res.token)
            storeUser(res.user)
            navigate('/admin')
        } catch (err: unknown) {
            if (err instanceof Error) {
                const apiErr = err as Error & { errors?: Record<string, string> }
                if (apiErr.errors) {
                    setFieldErrors(apiErr.errors)
                } else {
                    setGlobalError(apiErr.message)
                }
            }
        } finally {
            setLoading(false)
        }
    }

    function fieldClass(name: string) {
        return `w-full border rounded-md px-4 py-3 text-sm text-[#25324B] placeholder:text-[#A8ADB7] focus:outline-none focus:ring-1 transition-colors ${fieldErrors[name]
                ? 'border-red-400 focus:border-red-400 focus:ring-red-400'
                : 'border-[#D6DDEB] focus:border-[#4640DE] focus:ring-[#4640DE]'
            }`
    }

    return (
        <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center px-4 py-12">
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
                    <h1 className="text-2xl font-bold text-[#25324B] mb-1">Create an account</h1>
                    <p className="text-sm text-[#7C8493] mb-6">Sign up as a QuickHire admin</p>

                    {globalError && (
                        <div className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                            {globalError}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold text-[#515B6F] mb-1.5">Full Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={e => setName(e.target.value)}
                                placeholder="John Doe"
                                required
                                className={fieldClass('name')}
                            />
                            {fieldErrors.name && <p className="text-xs text-red-500 mt-1">{fieldErrors.name}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-[#515B6F] mb-1.5">Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                required
                                className={fieldClass('email')}
                            />
                            {fieldErrors.email && <p className="text-xs text-red-500 mt-1">{fieldErrors.email}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-[#515B6F] mb-1.5">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                placeholder="At least 6 characters"
                                required
                                className={fieldClass('password')}
                            />
                            {fieldErrors.password && <p className="text-xs text-red-500 mt-1">{fieldErrors.password}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-[#515B6F] mb-1.5">Confirm Password</label>
                            <input
                                type="password"
                                value={confirm}
                                onChange={e => setConfirm(e.target.value)}
                                placeholder="Repeat your password"
                                required
                                className={fieldClass('confirm')}
                            />
                            {fieldErrors.confirm && <p className="text-xs text-red-500 mt-1">{fieldErrors.confirm}</p>}
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#4640DE] hover:bg-[#3730C0] disabled:opacity-60 text-white font-semibold py-3 rounded-md transition-colors text-sm mt-2"
                        >
                            {loading ? 'Creating account…' : 'Create Account'}
                        </button>
                    </form>

                    <p className="text-center text-sm text-[#7C8493] mt-6">
                        Already have an account?{' '}
                        <Link to="/login" className="text-[#4640DE] font-semibold hover:underline">
                            Sign In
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
