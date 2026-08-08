import { ProductGridSkeleton } from '@/components/ui/ProductCardSkeleton';

export default function Loading() {
  return (
    <div dir="rtl" className="max-w-[1440px] mx-auto px-4 md:px-8 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
        <aside className="hidden lg:block h-fit">
          <div className="bg-white rounded-3xl p-5 h-96 animate-pulse" />
        </aside>
        <section>
          <div className="h-10 w-64 bg-gray-100 rounded-full animate-pulse mb-6" />
          <ProductGridSkeleton />
        </section>
      </div>
    </div>
  );
}
