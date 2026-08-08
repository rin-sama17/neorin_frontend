import Link from 'next/link'

const categories = [
    { title: 'ست روتختی', icon: 'fa-bed', href: '/products?categories=1' },
    { title: 'کالای خواب', icon: 'fa-moon', href: '/products?categories=2' },
    { title: 'کاور لحاف', icon: 'fa-blanket', href: '/products?categories=3' },
    { title: 'روبالشی', icon: 'fa-cloud', href: '/products?categories=4' },
    { title: 'تشک', icon: 'fa-layer-group', href: '/products?categories=5' },
    { title: 'سفارشی', icon: 'fa-star', href: '/order' },
]

const HiroCategory = () => {
    return (
        <section className="container py-6 md:py-10">
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-4">
                {categories.map(item => (
                    <Link
                        key={item.title}
                        href={item.href}
                        className="group bg-white rounded-2xl shadow-card p-4 md:p-5 flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-hover"
                    >
                        <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary text-xl md:text-2xl transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                            <i className={`fa-solid ${item.icon}`} />
                        </div>
                        <span className="text-xs md:text-sm font-medium text-text-primary text-center">
                            {item.title}
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    )
}

export default HiroCategory
