import { getFabrics } from "@/services";
import VerticalSlider from "./VerticalSlider";

const COLUMNS = 3;
const MIN_PER_COLUMN = 4;

function getFabricImageUrl(path) {
  if (!path) return null;
  const base = process.env.NEXT_PUBLIC_IMAGE_URL;
  return `${base}/${path.replace(/\\/g, "/")}`;
}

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
  const res = await getFabrics();
  const cards = (res?.data ?? []).map(toCard);
  const [col1, col2, col3] = splitIntoColumns(cards);

  return (
    <section className="relative min-h-[60vh] md:min-h-dvh grid lg:grid-cols-2 items-center justify-center overflow-hidden py-12 md:py-16 px-4 bg-slate-900 text-white">
      <div className="flex flex-col z-10 mb-8 lg:mb-0">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6">
          خوابینه
        </h2>
        <p className="text-base md:text-lg text-slate-400 mb-8 max-w-md leading-7">
          خرید راحت از کالای خواب لوکس با تنوع بیش از هزار پارچه مختلف
        </p>
        <a
          href="/order"
          className="btn btn-secondary w-fit text-white bg-white/10 hover:bg-white/20"
        >
          سفارش اختصاصی
        </a>
      </div>

      {col1 && (
        <div
          dir="ltr"
          className="relative flex gap-1.5 h-[50vh] md:h-[70vh] lg:h-[80vh] w-full max-w-xl skew-x-[-8deg]"
        >
          <VerticalSlider cards={col1} duration={20} direction="up" />
          <VerticalSlider cards={col2} duration={15} direction="down" />
          <VerticalSlider cards={col3} duration={25} direction="up" />
        </div>
      )}
    </section>
  );
}
