'use client'

import { LayoutDashboard, Package, ShoppingCart, Users as UsersIcon, DollarSign, TrendingUp, Activity } from 'lucide-react'

const stats = [
    { title: 'محصولات', value: '—', icon: Package, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'سفارشات', value: '—', icon: ShoppingCart, color: 'text-green-600', bg: 'bg-green-50' },
    { title: 'کاربران', value: '—', icon: UsersIcon, color: 'text-purple-600', bg: 'bg-purple-50' },
    { title: 'فروش کل', value: '—', icon: DollarSign, color: 'text-amber-600', bg: 'bg-amber-50' },
]

const Dashboard = () => {
    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 rounded-xl bg-primary/10">
                    <LayoutDashboard className="text-primary" size={24} />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-text-primary">داشبورد</h1>
                    <p className="text-sm text-text-secondary">خلاصه وضعیت فروشگاه</p>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map(stat => (
                    <div key={stat.title} className="card flex items-center gap-4 p-5">
                        <div className={`p-3 rounded-2xl ${stat.bg}`}>
                            <stat.icon size={24} className={stat.color} />
                        </div>
                        <div>
                            <p className="text-sm text-text-secondary">{stat.title}</p>
                            <p className="text-2xl font-bold text-text-primary mt-0.5">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="card p-8 text-center">
                <Activity size={40} className="mx-auto text-slate-300 mb-3" />
                <p className="text-text-secondary">برای مشاهده آمار دقیق، به بخش‌های مختلف مدیریت مراجعه کنید.</p>
            </div>
        </div>
    )
}

export default Dashboard
