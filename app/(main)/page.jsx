import HeroSlider from "@/components/home/slider/hero-slider/HeroSlider";
import ProductGrid from "@/components/home/product-grid/ProductGrid";
import Testimonials from "@/components/home/Testimonials/Testimonials";
import VerticalSliderSection from "@/components/home/slider/vertical-slider/VerticalSliderSection";
import HiroCategory from "@/components/home/hero-category/HiroCategory";

export const metadata = {
  title: "خوابینه | فروشگاه کالای خواب لوکس",
  description: "فروشگاه تخصصی کالای خواب لوکس با امکان سفارشی سازی",
};

const Home = () => {
  return (
    <>
      <HeroSlider />
      <ProductGrid />
      <HiroCategory />
      <VerticalSliderSection />
      {/* <Testimonials /> */}
    </>
  );
};

export default Home;
