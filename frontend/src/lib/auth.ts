import type { User } from '../types'

const TOKEN_KEY = 'qh_token'
const USER_KEY = 'qh_user'

export function getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token)
}

export function clearToken(): void {
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
}

export function getStoredUser(): User | null {
    try {
        const raw = localStorage.getItem(USER_KEY)
        return raw ? (JSON.parse(raw) as User) : null
    } catch {
        return null
    }
}

export function storeUser(user: User): void {
    localStorage.setItem(USER_KEY, JSON.stringify(user))
}

export function isAuthenticated(): boolean {
    const token = getToken()
    if (!token) return false

    // Decode exp without external library
    try {
        const payload = JSON.parse(atob(token.split('.')[1]))
        if (payload.exp && payload.exp < Date.now() / 1000) {
            clearToken()
            return false
        }
        return true
    } catch {
        return false
    }
}
