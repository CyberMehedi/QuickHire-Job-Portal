import { useState } from 'react'
import { applyJob } from '../../lib/api'
import { isValidEmail, isValidUrl } from '../../lib/utils'
import Button from '../ui/Button'
import Input from '../ui/Input'

interface ApplyFormProps {
    jobId: number
    jobTitle: string
}

interface FormState {
    name: string
    email: string
    resume_link: string
    cover_note: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

export default function ApplyForm({ jobId, jobTitle }: ApplyFormProps) {
    const [form, setForm] = useState<FormState>({ name: '', email: '', resume_link: '', cover_note: '' })
    const [errors, setErrors] = useState<FormErrors>({})
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [apiError, setApiError] = useState('')

    function validate(): boolean {
        const e: FormErrors = {}
        if (!form.name.trim()) e.name = 'Full name is required.'
        if (!form.email.trim()) e.email = 'Email is required.'
        else if (!isValidEmail(form.email)) e.email = 'Please enter a valid email address.'
        if (!form.resume_link.trim()) e.resume_link = 'Resume link is required.'
        else if (!isValidUrl(form.resume_link)) e.resume_link = 'Please enter a valid URL.'
        if (!form.cover_note.trim()) e.cover_note = 'Cover note is required.'
        else if (form.cover_note.trim().length < 20) e.cover_note = 'Cover note must be at least 20 characters.'
        setErrors(e)
        return Object.keys(e).length === 0
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        setApiError('')
        if (!validate()) return
        setLoading(true)
        try {
            await applyJob({ job_id: jobId, ...form })
            setSuccess(true)
        } catch (err: unknown) {
            const apiErr = err as Error & { errors?: Record<string, string> }
            if (apiErr.errors) {
                setErrors(apiErr.errors as FormErrors)
            } else {
                setApiError(apiErr.message || 'Something went wrong. Please try again.')
            }
        } finally {
            setLoading(false)
        }
    }

    if (success) {
        return (
            <div className="bg-success/10 border border-success rounded-card p-8 text-center">
                <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="#56CDAD" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h3 className="text-xl font-bold text-dark-text mb-2">Application Submitted!</h3>
                <p className="text-dark-muted text-sm">
                    Your application for <strong>{jobTitle}</strong> has been submitted successfully. The hiring team will review it and be in touch with you.
                </p>
            </div>
        )
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <Input
                label="Full Name"
                placeholder="Enter your full name"
                value={form.name}
                onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                error={errors.name}
            />
            <Input
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                error={errors.email}
            />
            <Input
                label="Resume / Portfolio Link"
                type="url"
                placeholder="https://your-resume.com"
                value={form.resume_link}
                onChange={e => setForm(p => ({ ...p, resume_link: e.target.value }))}
                error={errors.resume_link}
            />
            <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-dark-text">Cover Note</label>
                <textarea
                    rows={5}
                    placeholder="Tell us why you're a great fit for this role..."
                    value={form.cover_note}
                    onChange={e => setForm(p => ({ ...p, cover_note: e.target.value }))}
                    className={`w-full border rounded px-4 py-3 text-sm text-dark-text placeholder:text-dark-subtle focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition resize-none ${errors.cover_note ? 'border-danger' : 'border-light-border'}`}
                />
                {errors.cover_note && <p className="text-xs text-danger">{errors.cover_note}</p>}
            </div>

            {apiError && (
                <div className="bg-danger/10 border border-danger/30 rounded px-4 py-3 text-sm text-danger">
                    {apiError}
                </div>
            )}

            <Button type="submit" size="lg" loading={loading} className="w-full">
                Apply Now
            </Button>
        </form>
    )
}
