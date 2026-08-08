'use client'

import { cn } from '@/lib/utils'

export default function FormError({ error, className }) {
    if (!error) return null

    const messages = Array.isArray(error) ? error : [error]

    return (
        <div
            className={cn(
                'bg-red-50 border border-red-200 rounded-xl p-4',
                className,
            )}
            role="alert"
        >
            <div className="flex items-start gap-2.5">
                <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="shrink-0 mt-0.5 text-red-500"
                >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <div className="space-y-1">
                    {messages.map((msg, i) => (
                        <p key={i} className="text-sm text-red-700">
                            {msg}
                        </p>
                    ))}
                </div>
            </div>
        </div>
    )
}
