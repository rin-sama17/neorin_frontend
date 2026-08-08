'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectCards, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/autoplay'
import 'swiper/css/effect-cards'

const testimonials = [
    { name: 'سارا احمدی', text: 'کیفیت پارچه فوق‌العاده بود. روتختی خیلی نرم و لطیفه و بعد از شستشو هم تغییر نکرده.' },
    { name: 'مریم حسینی', text: 'سفارشی سازی عالی بود. دقیقاً همون چیزی که می‌خواستم ساخته شد. خیلی ممنونم!' },
    { name: 'نیلوفر کریمی', text: 'ارسال سریع و بسته‌بندی شیک. محصول دقیقاً مثل عکس‌ها بود. پیشنهاد می‌کنم.' },
    { name: 'زهرا محمدی', text: 'بهترین فروشگاه کالای خوابی که تا حالا ازش خرید کردم. حتماً دوباره خرید می‌کنم.' },
    { name: 'الناز رضایی', text: 'طراحی‌های خیلی خاص و متفاوتی دارن. محصولشون واقعاً لوکسه.' },
]

const Testimonials = () => (
    <section className="py-10 md:py-16">
        <div className="container">
            <div className="text-center mb-8 md:mb-12">
                <h2 className="text-xl md:text-2xl font-bold text-text-primary mb-2">
                    نظرات مشتریان
                </h2>
                <p className="text-sm text-text-secondary">
                    تجربه خرید مشتریان ما
                </p>
            </div>
            <div className="flex justify-center">
                <Swiper
                    effect="cards"
                    grabCursor={true}
                    modules={[EffectCards, Autoplay]}
                    autoplay={{ delay: 4000, disableOnInteraction: false }}
                    className="w-[300px] md:w-[340px] h-[320px] md:h-[360px]"
                >
                    {testimonials.map((item, index) => (
                        <SwiperSlide key={index}>
                            <div className="bg-white rounded-3xl shadow-card p-6 md:p-8 w-full h-full flex flex-col items-center justify-center text-center">
                                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                                    <svg className="w-7 h-7 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                                        <circle cx="12" cy="7" r="4" />
                                    </svg>
                                </div>
                                <h4 className="text-base font-bold text-text-primary mb-3">
                                    {item.name}
                                </h4>
                                <p className="text-sm text-text-secondary leading-7">
                                    "{item.text}"
                                </p>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    </section>
)

export default Testimonials
