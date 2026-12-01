"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";

import "swiper/css";
import "swiper/css/free-mode";

import Product from "@/common/product/Product";

const ProductSlider = ({ products = [] }) => {
  return (
    <Swiper
      modules={[FreeMode]}
      dir="rtl"
      slidesPerView={1.4}
      spaceBetween={12}
      freeMode={{
        enabled: true,
        sticky: false,
      }}
      breakpoints={{
        480: {
          slidesPerView: 2,
          spaceBetween: 14,
        },
        640: {
          slidesPerView: 2.5,
          spaceBetween: 16,
        },
        768: {
          slidesPerView: 3,
          spaceBetween: 18,
        },
        1024: {
          slidesPerView: 4,
          spaceBetween: 20,
        },
        1280: {
          slidesPerView: 5,
          spaceBetween: 24,
        },
      }}
      className="!overflow-visible !pb-2"
    >
      {products.map((product) => (
        <SwiperSlide key={product.id}>
          <Product product={product} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default ProductSlider;
