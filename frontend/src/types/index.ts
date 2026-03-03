export interface Job {
    id: number
    title: string
    company: string
    location: string
    category: string
    description: string
    job_type: string
    salary?: string
    featured: number
    logo_color?: string
    created_at: string
}

export interface Application {
    id: number
    job_id: number
    name: string
    email: string
    resume_link: string
    cover_note: string
    created_at: string
}

export interface ApiResponse<T> {
    data: T
}

export interface ApiCollection<T> {
    data: T[]
    meta: { count: number }
}

export interface ApiErrors {
    errors: Record<string, string>
}

export interface JobFilters {
    q?: string
    category?: string
    location?: string
    sort?: string
    featured?: string
}

// ── Auth ─────────────────────────────────────────────────────────────────────
export interface User {
    id: number
    name: string
    email: string
    created_at?: string
}

export interface AuthResponse {
    token: string
    user: User
}

export interface LoginPayload {
    email: string
    password: string
}

export interface SignupPayload {
    name: string
    email: string
    password: string
}

export interface ApplicationWithJob extends Application {
    job_title: string
    company: string
}
