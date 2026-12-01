'use client'

export default function TopBar() {
    return (
        <div className="bg-primary text-white text-xs py-2 px-4 hidden md:block">
            <div className="container flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <svg className="w-3.5 h-3.5 text-secondary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2L2 7l10 5 10-5-10-5z" />
                        <path d="M2 17l10 5 10-5" />
                        <path d="M2 12l10 5 10-5" />
                    </svg>
                    <span>امکان سفارشی سازی روتختی</span>
                </div>
                <div className="flex items-center gap-2">
                    <span>یه خواب خوب و شیرین</span>
                    <svg className="w-3.5 h-3.5 text-secondary" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                    </svg>
                </div>
            </div>
        </div>
    )
}
