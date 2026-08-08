import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
    return twMerge(clsx(inputs))
}

export function formatToman(amount) {
    if (amount == null || isNaN(amount)) return '۰ تومان'
    return new Intl.NumberFormat('fa-IR').format(amount) + ' تومان'
}

export function formatDate(date) {
    if (!date) return ''
    return new Intl.DateTimeFormat('fa-IR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    }).format(new Date(date))
}

export function formatNumber(num) {
    if (num == null || isNaN(num)) return '۰'
    return new Intl.NumberFormat('fa-IR').format(num)
}

export function slugify(text) {
    return text
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '')
}

export function getImageUrl(path) {
    if (!path) return '/images/placeholder.png'
    if (path.startsWith('http')) return path
    return `${process.env.NEXT_PUBLIC_BACKEND_URL}/${path}`
}

export function pick(obj, keys) {
    const result = {}
    keys.forEach(key => {
        if (key in obj) result[key] = obj[key]
    })
    return result
}

export function omit(obj, keys) {
    const result = { ...obj }
    keys.forEach(key => delete result[key])
    return result
}
