import type {
    Job,
    Application,
    ApplicationWithJob,
    ApiResponse,
    ApiCollection,
    JobFilters,
    AuthResponse,
    LoginPayload,
    SignupPayload,
} from '../types'
import { getToken } from './auth'

const BASE_URL = (import.meta.env.VITE_API_BASE_URL as string) || 'http://localhost:8000/api'

// ── Structured API error ─────────────────────────────────────────────────────
export interface ApiError {
    status: number
    message: string
    errors?: Record<string, string>
    raw?: unknown
}

export function isApiError(e: unknown): e is ApiError {
    return (
        typeof e === 'object' &&
        e !== null &&
        'status' in e &&
        'message' in e
    )
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
    const token = getToken()
    const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    }
    if (token) {
        headers['Authorization'] = `Bearer ${token}`
    }

    let res: Response
    try {
        res = await fetch(`${BASE_URL}${path}`, { headers, ...options })
    } catch {
        throw { status: 0, message: 'Network error — could not reach server.' } as ApiError
    }

    const text = await res.text()

    if (!text || text.trim() === '') {
        throw {
            status: res.status,
            message: `Empty response from server (HTTP ${res.status})`,
        } as ApiError
    }

    let data: unknown
    try {
        data = JSON.parse(text)
    } catch {
        throw {
            status: res.status,
            message: `Server returned non-JSON response (HTTP ${res.status})`,
            raw: text.slice(0, 300),
        } as ApiError
    }

    if (!res.ok) {
        const body = data as Record<string, unknown>
        throw {
            status: res.status,
            message: (body?.message as string) || (body?.error as string) || 'Request failed',
            errors: body?.errors as Record<string, string> | undefined,
            raw: body,
        } as ApiError
    }

    return data as T
}

// ── Jobs ────────────────────────────────────────────────────────────────────
export async function getJobs(filters: JobFilters = {}): Promise<ApiCollection<Job>> {
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([k, v]) => {
        if (v !== undefined && v !== '') params.set(k, v)
    })
    const qs = params.toString()
    return request<ApiCollection<Job>>(`/jobs${qs ? `?${qs}` : ''}`)
}

export async function getAdminJobs(filters: JobFilters = {}): Promise<ApiCollection<Job>> {
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([k, v]) => {
        if (v !== undefined && v !== '') params.set(k, v)
    })
    const qs = params.toString()
    return request<ApiCollection<Job>>(`/admin/jobs${qs ? `?${qs}` : ''}`)
}

export async function getJob(id: number): Promise<ApiResponse<Job>> {
    return request<ApiResponse<Job>>(`/jobs/${id}`)
}

export async function createJob(data: Partial<Job>): Promise<ApiResponse<Job>> {
    return request<ApiResponse<Job>>('/jobs', {
        method: 'POST',
        body: JSON.stringify(data),
    })
}

export async function deleteJob(id: number): Promise<void> {
    await request(`/jobs/${id}`, { method: 'DELETE' })
}

// ── Applications ─────────────────────────────────────────────────────────────
export async function applyJob(data: Omit<Application, 'id' | 'created_at'>): Promise<ApiResponse<Application>> {
    return request<ApiResponse<Application>>('/applications', {
        method: 'POST',
        body: JSON.stringify(data),
    })
}

export async function getApplications(jobId?: number): Promise<{ data: ApplicationWithJob[]; total: number }> {
    const qs = jobId ? `?job_id=${jobId}` : ''
    // Backend returns: { data: [...], total: N }
    return request<{ data: ApplicationWithJob[]; total: number }>(`/applications${qs}`)
}

// ── Auth ─────────────────────────────────────────────────────────────────────
export async function login(payload: LoginPayload): Promise<AuthResponse> {
    return request<AuthResponse>('/auth/login', {
        method: 'POST',
        body: JSON.stringify(payload),
    })
}

export async function signup(payload: SignupPayload): Promise<AuthResponse> {
    return request<AuthResponse>('/auth/signup', {
        method: 'POST',
        body: JSON.stringify(payload),
    })
}

export async function getMe(): Promise<{ user: import('../types').User }> {
    return request('/auth/me')
}

// ── Admin ─────────────────────────────────────────────────────────────────────
export interface AdminStats {
    liveJobs: number
    applicants: number
    shortlisted: number
    newCandidates7d?: number
}

export async function getAdminStats(): Promise<{ data: AdminStats }> {
    try {
        return await request<{ data: AdminStats }>('/admin/stats')
    } catch {
        // Fallback: derive from jobs + applications if /admin/stats unavailable
        const [jobsRes, appsRes] = await Promise.all([getJobs(), getApplications()])
        return {
            data: {
                liveJobs: jobsRes.data.length,
                applicants: appsRes.data.length,
                shortlisted: Math.round(appsRes.data.length * 0.4),
                newCandidates7d: appsRes.data.length,
            },
        }
    }
}

// ── Admin Dashboard ──────────────────────────────────────────────────────────
export interface DashboardParams {
    from: string   // YYYY-MM-DD
    to: string     // YYYY-MM-DD
    group: 'week' | 'month' | 'year'
}

export interface DashboardJobLatest {
    id: number
    title: string
    company: string
    job_type: string
    logo_color: string
}

export interface DashboardByType {
    type: string
    count: number
}

export interface DashboardData {
    cards: {
        newCandidates: number
        scheduleToday: number
        messagesReceived: number
    }
    jobStatistics: {
        group: string
        labels: string[]
        views: number[]
        applied: number[]
    }
    jobOpen: {
        count: number
        latest: DashboardJobLatest[]
    }
    applicantsSummary: {
        total: number
        byType: DashboardByType[]
    }
}

export async function getAdminDashboard(params: DashboardParams): Promise<{ data: DashboardData }> {
    const qs = new URLSearchParams({
        from: params.from,
        to: params.to,
        group: params.group,
    }).toString()
    return request<{ data: DashboardData }>(`/admin/dashboard?${qs}`)
}

