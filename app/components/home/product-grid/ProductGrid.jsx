import { getProducts } from "@/services";
import ProductSlider from "./ProductSlider";
import Product from "@/common/product/Product";
import Link from "next/link";

const ProductGrid = async () => {
  const products = await getProducts();

  if (!products?.data?.length) return null;

  return (
    <section className="container py-6 md:py-10">
      <div className="flex items-center justify-between mb-6 md:mb-8">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-text-primary">
            محصولات ویژه
          </h2>
          <p className="text-sm text-text-secondary mt-1">
            محبوب‌ترین محصولات ما
          </p>
        </div>
        <Link
          href="/products"
          className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
        >
          مشاهده همه
        </Link>
      </div>
      <div className="sm:hidden -mx-4">
        <div
          className="
      flex gap-3 overflow-x-auto overscroll-x-contain
      snap-x snap-mandatory scroll-px-4 px-4 pb-2
      [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
    "
        >
          {products.data.map((p) => (
            <div key={p.id}>
              <Product product={p} />
            </div>
          ))}
        </div>
      </div>
      <div className="hidden sm:block">
        <ProductSlider products={products.data} />
      </div>
    </section>
  );
};

export default ProductGrid;
