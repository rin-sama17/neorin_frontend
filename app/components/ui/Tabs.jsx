'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

export function Tabs({ tabs, defaultTab, className, onChange }) {
    const [active, setActive] = useState(defaultTab || tabs[0]?.key)

    const handleChange = key => {
        setActive(key)
        onChange?.(key)
    }

    return (
        <div className={className}>
            <div className="flex gap-1 border-b border-slate-100">
                {tabs.map(tab => (
                    <button
                        key={tab.key}
                        type="button"
                        onClick={() => handleChange(tab.key)}
                        className={cn(
                            'relative px-4 py-2.5 text-sm font-medium transition-colors',
                            active === tab.key
                                ? 'text-primary'
                                : 'text-text-secondary hover:text-text-primary',
                        )}
                    >
                        {tab.label}
                        {tab.count != null && (
                            <span className="mr-1.5 text-xs text-slate-400">
                                ({tab.count})
                            </span>
                        )}
                        {active === tab.key && (
                            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
                        )}
                    </button>
                ))}
            </div>
            <div className="pt-4">
                {tabs.find(t => t.key === active)?.content}
            </div>
        </div>
    )
}
