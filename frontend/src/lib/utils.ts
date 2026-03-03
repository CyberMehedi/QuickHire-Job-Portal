// classnames helper
export function cn(...classes: (string | undefined | null | false)[]): string {
    return classes.filter(Boolean).join(' ')
}

// Category pastel color map
export const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
    Design: { bg: '#E5F5FF', text: '#0066CC' },
    Marketing: { bg: '#FFF0EB', text: '#CC3200' },
    Sales: { bg: '#EEFFEE', text: '#007A00' },
    Finance: { bg: '#FFF5E0', text: '#996000' },
    Technology: { bg: '#EDE8FF', text: '#5A00CC' },
    Engineering: { bg: '#E8F5FF', text: '#0055AA' },
    Business: { bg: '#FFF0FF', text: '#880099' },
    'Human Resource': { bg: '#FFECEC', text: '#BB0000' },
}

export function getCategoryStyle(category: string) {
    return CATEGORY_COLORS[category] || { bg: '#F1F2F4', text: '#515B6F' }
}

// Validate email
export function isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

// Validate URL
export function isValidUrl(url: string): boolean {
    try {
        new URL(url)
        return true
    } catch {
        return false
    }
}

// Truncate text
export function truncate(text: string, maxLen: number): string {
    if (text.length <= maxLen) return text
    return text.slice(0, maxLen).trimEnd() + '…'
}

// Time ago
export function timeAgo(dateStr: string): string {
    const date = new Date(dateStr)
    const now = new Date()
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000)

    if (diff < 60) return `${diff}s ago`
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
    return `${Math.floor(diff / 86400)}d ago`
}
