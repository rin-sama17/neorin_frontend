import { getCategories } from "@/services";
import CategoryExplorer from "./CategoryExplorer";

const Page = async () => {
  const { data: categories } = await getCategories();

  return (
    <div dir="rtl" className="min-h-dvh bg-cream">
      <div className="mx-auto max-w-6xl sm:px-5 sm:py-10 lg:px-6 lg:py-14">
        {/* Header */}
        <div className="mb-6 hidden md:flex flex-col gap-1.5 sm:mb-8 lg:mb-10 sm:gap-2">
          <h1 className="text-xl font-bold text-primary sm:text-2xl lg:text-[28px]">
            دسته‌بندی محصولات
          </h1>

          <p className="text-xs leading-6 text-primary/50 sm:text-[13px] lg:text-[14px]">
            دسته مورد نظر خود را انتخاب کنید تا محصولات مرتبط را ببینید
          </p>
        </div>

        {/* Categories */}
        {categories && categories.length > 0 ? (
          <CategoryExplorer categories={categories} />
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-primary/15 py-14 sm:py-20 text-center">
            <span className="mb-2 text-sm font-semibold text-primary/60 sm:text-[15px]">
              دسته‌بندی‌ای یافت نشد
            </span>

            <span className="text-xs text-primary/35 sm:text-[13px]">
              هنوز دسته‌بندی‌ای ثبت نشده است
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;
