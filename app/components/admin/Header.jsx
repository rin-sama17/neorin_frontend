'use client'

import { useState } from 'react'
import { Menu, Bell, Search } from 'lucide-react'

const Header = ({ onMenuToggle }) => {
    const [showSearch, setShowSearch] = useState(false)

    return (
        <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
            <div className="flex items-center justify-between px-4 lg:px-6 h-16">
                <div className="flex items-center gap-3">
                    <button
                        onClick={onMenuToggle}
                        className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors lg:hidden"
                    >
                        <Menu size={20} />
                    </button>
                    <div className="hidden sm:flex items-center">
                        <h1 className="text-lg font-semibold text-text-primary">پنل مدیریت</h1>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        onClick={() => setShowSearch(!showSearch)}
                        className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors lg:hidden"
                    >
                        <Search size={18} />
                    </button>
                    <button className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors relative">
                        <Bell size={18} />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full" />
                    </button>
                    <div className="flex items-center gap-2 pr-3 border-r border-slate-200 mr-2">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-xs font-medium text-primary">مد</span>
                        </div>
                        <div className="hidden sm:block">
                            <p className="text-sm font-medium text-text-primary">مدیر</p>
                            <p className="text-xs text-text-secondary">admin@breeze.local</p>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header
