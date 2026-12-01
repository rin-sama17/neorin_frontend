import { getCategories } from "@/(main)/services";
import ShowImage from "@/common/image/ShowImage";
import Link from "next/link";

const MAX_ITEMS = 8; // کل آیتم‌ها، شامل دکمه «بیشتر»

const itemClass =
  "group flex flex-col items-center gap-2 focus-visible:outline-none";

const circleClass =
  "w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105 group-focus-visible:ring-2 group-focus-visible:ring-primary/40";

const labelClass =
  "text-xs md:text-sm font-medium text-text-primary text-center leading-6 line-clamp-2";

const HeroCategory = async () => {
  let categories = [];

  try {
    const res = await getCategories();
    categories = res?.data ?? [];
  } catch (error) {
    console.error("Failed to load categories:", error);
  }

  if (!categories.length) return null;

  return (
    <section aria-label="دسته‌بندی‌ها" className="container py-6 md:py-10">
      <h2 className="text-xl md:text-2xl font-bold text-text-primary mb-4 mr-2">
        دسته بندی ها
      </h2>
      <div className="grid grid-cols-4 md:grid-cols-8 gap-x-2 gap-y-5 md:gap-4">
        {categories.slice(0, MAX_ITEMS - 1).map((item) => (
          <Link
            key={item.id}
            href={`/products?categories=${item.id}`}
            className={itemClass}
          >
            <div className={`${circleClass} bg-white ring-1 ring-black/10`}>
              {item.image ? (
                <ShowImage
                  src={item.image}
                  alt=""
                  width={160}
                  height={160}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="text-xl font-bold text-primary"
                >
                  {item.name?.charAt(0)}
                </span>
              )}
            </div>
            <span className={labelClass}>{item.name}</span>
          </Link>
        ))}

        {/* دکمه «بیشتر» */}
        <Link href="/categories" className={itemClass}>
          <div className={`${circleClass} bg-slate-300 gap-1`}>
            <span className="w-1 h-1 rounded-full bg-gray-500" />
            <span className="w-1 h-1 rounded-full bg-gray-500" />
            <span className="w-1 h-1 rounded-full bg-gray-500" />
          </div>
          <span className={labelClass}>بیشتر</span>
        </Link>
      </div>
    </section>
  );
};

export default HeroCategory;
