import Link from 'next/link'

const Footer = () => (
    <footer className="bg-slate-900 text-white mt-16">
        <div className="container py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="md:col-span-2">
                    <h2 className="text-2xl font-bold mb-3">Breeze</h2>
                    <p className="text-slate-400 text-sm leading-7">
                        فروشگاه تخصصی کالای خواب لوکس با امکان سفارشی سازی
                    </p>
                </div>
                <div>
                    <h3 className="font-semibold mb-4 text-sm">دسترسی سریع</h3>
                    <div className="flex flex-col gap-2">
                        <Link href="/products" className="text-sm text-slate-400 hover:text-white transition-colors">محصولات</Link>
                        <Link href="/order" className="text-sm text-slate-400 hover:text-white transition-colors">سفارش اختصاصی</Link>
                        <Link href="/dashboard" className="text-sm text-slate-400 hover:text-white transition-colors">حساب کاربری</Link>
                    </div>
                </div>
                <div>
                    <h3 className="font-semibold mb-4 text-sm">ارتباط با ما</h3>
                    <div className="flex flex-col gap-2 text-sm text-slate-400">
                        <span>support@breeze.ir</span>
                        <span>۰۲۱-۱۲۳۴۵۶۷۸</span>
                    </div>
                </div>
            </div>
            <div className="border-t border-slate-800 mt-8 pt-6 text-center text-xs text-slate-500">
                © ۱۴۰۵ Breeze. تمامی حقوق محفوظ است.
            </div>
        </div>
    </footer>
)

export default Footer
