import Image from "next/image";
import Link from "next/link";

const EMAIL = "support@khabineh.ir"; // آدرس واقعی خودت رو بذار
const PHONE_DISPLAY = "۰۲۱-۱۲۳۴۵۶۷۸";
const PHONE_HREF = "+9232585990";

const quickLinks = [
  { href: "/products", label: "محصولات" },
  { href: "/order", label: "سفارش اختصاصی" },
  { href: "/dashboard", label: "حساب کاربری" },
];

const linkClass =
  "text-sm text-slate-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:text-white focus-visible:underline";

const Footer = () => {
  const year = new Date().toLocaleDateString("fa-IR", { year: "numeric" });

  return (
    <footer className="bg-slate-900 text-white">
      <div className="container py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <Link href="/" className="inline-block text-2xl font-bold mb-3">
              خوابینه
            </Link>
            <p className="text-slate-400 text-sm leading-7 mb-4 max-w-sm">
              فروشگاه تخصصی کالای خواب لوکس با امکان سفارشی‌سازی
            </p>
            <a
              referrerPolicy="origin"
              target="_blank"
              href="https://trustseal.enamad.ir/?id=8305008&Code=k0BAyhWTRknyRXHr8PR3lceAHloyX9i8"
            >
              <Image
                referrerPolicy="origin"
                src="/assets/enamad.jpg"
                width={200}
                height={200}
                alt="enamad"
                className="cursor-pointer w-24 h-24 md:h-32 md:w-32"
                code="k0BAyhWTRknyRXHr8PR3lceAHloyX9i8"
              />
            </a>
          </div>

          <nav aria-labelledby="footer-quick-links">
            <h2 id="footer-quick-links" className="font-semibold mb-4 text-sm">
              دسترسی سریع
            </h2>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-semibold mb-4 text-sm">ارتباط با ما</h2>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  dir="ltr"
                  className={`${linkClass} inline-block`}
                >
                  {EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${PHONE_HREF}`}
                  dir="ltr"
                  className={`${linkClass} inline-block`}
                >
                  {PHONE_HREF}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-6 text-center text-xs text-slate-400">
          © {year} خوابینه. تمامی حقوق محفوظ است.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
