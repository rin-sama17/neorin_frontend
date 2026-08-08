'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import Product from '@/common/product/Product'

const ProductSlider = ({ products }) => {
    return (
        <Swiper
            slidesPerView={1.3}
            spaceBetween={16}
            breakpoints={{
                480: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
            }}
            className="!overflow-visible"
        >
            {products.map((product, index) => (
                <SwiperSlide key={index}>
                    <Product product={product} />
                </SwiperSlide>
            ))}
        </Swiper>
    )
}

export default ProductSlider
