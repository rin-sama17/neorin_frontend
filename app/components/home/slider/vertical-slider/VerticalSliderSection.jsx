import Link from "next/link";
import { ArrowLeft, Scissors } from "lucide-react";
import { getFabrics } from "@/services";
import VerticalSlider from "./VerticalSlider";

const COLUMNS = 3;
const MIN_PER_COLUMN = 4;

const highlights = [
  { value: "+۱۰۰۰", label: "طرح و پارچه" },
  { value: "اختصاصی", label: "دوخت به اندازه‌ی شما" },
  { value: "آنلاین", label: "انتخاب و سفارش آسان" },
];

function toCard(fabric) {
  return {
    id: fabric.id,
    label: fabric.title,
    image: fabric.image?.currentImage,
  };
}

function splitIntoColumns(cards) {
  if (!cards.length) return [];

  const cols = Array.from({ length: COLUMNS }, () => []);
  cards.forEach((card, i) => cols[i % COLUMNS].push(card));

  return cols.map((col, i) => {
    // اگر پارچه‌ها کمتر از ۳ تا بود، ستون خالی را با آیتم‌های چرخیده پر می‌کنیم
    const offset = i % cards.length;
    const base = col.length
      ? col
      : [...cards.slice(offset), ...cards.slice(0, offset)];

    // تکرار تا ارتفاع کافی برای حلقه بی‌پرش
    const filled = [];
    while (filled.length < MIN_PER_COLUMN) filled.push(...base);
    return filled;
  });
}

export default async function VerticalSliderSection() {
  // خطای API نباید کل صفحه‌ی اصلی را از کار بیندازد
  const res = await getFabrics().catch(() => null);
  const columns = splitIntoColumns((res?.data ?? []).map(toCard));
  const [col1, col2, col3] = columns;

  return (
    <section
      dir="rtl"
      className="relative isolate overflow-hidden bg-[#121640] px-4 py-12 text-white sm:px-6 md:py-16 lg:px-10"
    >
      {/* هاله‌های نور پس‌زمینه */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-[#F5820A]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/4 -z-10 h-[28rem] w-[28rem] rounded-full bg-indigo-500/20 blur-3xl"
      />

      <div
        className={`mx-auto grid max-w-7xl items-center gap-12 lg:min-h-[80vh] ${
          col1 ? "lg:grid-cols-2" : ""
        }`}
      >
        <div className="text-center lg:text-right">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-[#FFE8CC] md:text-sm">
            <Scissors size={16} className="text-[#F5820A]" />
            کالای خواب و منسوجات سفارشی
          </p>

          <h1 className="text-4xl font-bold leading-snug md:text-5xl md:leading-snug xl:text-6xl xl:leading-snug">
            خوابینه؛
            <span className="block text-[#F5820A]">خانه‌ی خواب آرام</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-slate-300 md:text-base md:leading-9 lg:mx-0">
            هر روزِ خوب از یک خواب خوب شروع می‌شود. از میان بیش از هزار پارچه
            انتخاب کنید؛ با لطافتی که حس می‌کنید، دوختی که می‌ماند و طرحی که
            اتاق خوابتان را دوست‌داشتنی‌تر می‌کند.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              href="/products"
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#F5820A] px-7 text-sm font-bold text-[#121640] transition hover:bg-[#ff9a2e]"
            >
              مشاهده محصولات
              <ArrowLeft size={18} />
            </Link>
            <Link
              href="/about-us"
              className="flex h-12 items-center justify-center rounded-xl border border-white/20 bg-white/5 px-7 text-sm font-semibold transition hover:bg-white/15"
            >
              سفارش اختصاصی
            </Link>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
            {highlights.map((item) => (
              <div key={item.label} className="flex flex-col-reverse gap-1">
                <dt className="text-[11px] leading-5 text-slate-400 md:text-xs">
                  {item.label}
                </dt>
                <dd className="text-lg font-bold md:text-2xl">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {col1 && (
          <div
            dir="ltr"
            className="relative mx-auto flex h-[50vh] w-full max-w-xl skew-x-[-8deg] gap-2 overflow-hidden px-2 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] md:h-[65vh] lg:h-[80vh]"
          >
            <VerticalSlider cards={col1} duration={20} direction="up" />
            <VerticalSlider cards={col2} duration={15} direction="down" />
            <VerticalSlider cards={col3} duration={25} direction="up" />
          </div>
        )}
      </div>
    </section>
  );
}
