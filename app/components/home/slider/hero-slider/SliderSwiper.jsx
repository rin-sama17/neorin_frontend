'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import Slider from './Slider'

const SliderSwiper = ({ sliders }) => {
    return (
        <Swiper
            spaceBetween={16}
            slidesPerView={1}
            loop={true}
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="rounded-3xl overflow-hidden"
        >
            {sliders.map((slider, index) => (
                <SwiperSlide key={index}>
                    <Slider slider={slider} />
                </SwiperSlide>
            ))}
        </Swiper>
    )
}

export default SliderSwiper
