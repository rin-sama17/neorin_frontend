"use client";

import { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs, Keyboard } from "swiper/modules";
import InnerImageZoom from "react-inner-image-zoom";
import "react-inner-image-zoom/lib/styles.min.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import ShowImage from "@/common/image/ShowImage";
import PinchZoomImage from "./PinchZoomImage";

const MAX_THUMBS = 4;

const fullSrc = (src) => {
  if (!src) return "";
  return src.startsWith("http")
    ? src
    : `${process.env.NEXT_PUBLIC_IMAGE_URL}/${src}`;
};

const GallerySlider = ({
  gallery = [],
  slug,
  image,
  sizeImages = [], // [{ id, indexArray }]
  activeSizeId = null,
}) => {
  const [modalThumbs, setModalThumbs] = useState(null);
  const [mainSwiper, setMainSwiper] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [startIndex, setStartIndex] = useState(0);
  const firstRun = useRef(true);

  // آرایه‌ی یکدست: عکس اصلی، گالری، عکس سایزها
  const images = [
    image?.indexArray ? { id: "main", ...image.indexArray } : null,
    ...(gallery ?? [])
      .slice(0, 5)
      .map((g) =>
        g?.url?.indexArray ? { id: `g${g.id}`, ...g.url.indexArray } : null,
      ),
    ...(sizeImages ?? []).map((s) =>
      s?.indexArray ? { id: `s${s.id}`, sizeId: s.id, ...s.indexArray } : null,
    ),
  ].filter(Boolean);

  const hasMore = images.length > MAX_THUMBS;
  const visibleThumbs = hasMore ? images.slice(0, MAX_THUMBS) : images;

  // با عوض شدن سایز، به عکس همان سایز برو
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    if (!mainSwiper || mainSwiper.destroyed || activeSizeId == null) return;

    const index = images.findIndex((img) => img.sizeId === activeSizeId);
    if (index >= 0) mainSwiper.slideTo(index);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSizeId]);

  // بستن با Esc و قفل اسکرول صفحه
  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e) => e.key === "Escape" && setModalOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

  const openModal = (index) => {
    setStartIndex(index);
    setModalOpen(true);
  };

  if (images.length === 0) return null;

  return (
    <div className="flex w-full flex-col items-center p-4">
      {/* اسلایدر اصلی */}
      <Swiper
        modules={[Navigation]}
        slidesPerView={1}
        onSwiper={setMainSwiper}
        onSlideChange={(s) => setActiveIndex(s.activeIndex)}
        className="relative mb-4 w-full"
      >
        {images.map((img, index) => (
          <SwiperSlide key={img.id}>
            <div
              className="relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-lg shadow-lg"
              onClick={() => openModal(index)}
            >
              <InnerImageZoom
                src={fullSrc(img.large)}
                zoomSrc={fullSrc(img.large)}
                zoomType="hover"
                zoomScale={1}
                zoomPreload
                width={800}
                height={600}
                className="!block !h-full !w-full"
                imgAttributes={{ className: "h-full w-full object-contain" }}
                alt={`${slug}-${index}`}
              />
            </div>
          </SwiperSlide>
        ))}

        <button
          type="button"
          onClick={() => openModal(activeIndex)}
          className="absolute bottom-2 left-2 z-10 flex items-center gap-2 rounded-md px-2 py-1 text-xl text-white backdrop-brightness-50"
        >
          <i className="fa fa-expand" />
          {images.length}
        </button>
      </Swiper>
      {/* <Swiper
        modules={[Navigation, Keyboard, Thumbs]}
        navigation
        keyboard
        dir="rtl"
        initialSlide={startIndex}
        slidesPerView={1}
        allowTouchMove={false}
        thumbs={{
          swiper: modalThumbs && !modalThumbs.destroyed ? modalThumbs : null,
        }}
        className="h-full w-full"
      >
        {images.map((img, index) => (
          <SwiperSlide key={img.id}>
            <div className="flex h-full w-full items-center justify-center">
              <PinchZoomImage
                key={img.id}
                src={fullSrc(img.large)}
                alt={`${slug}-full-${index}`}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper> */}

      {/* تصاویر کوچک: حداکثر ۴ تا + دکمه‌ی همه موارد */}
      {images.length > 1 && (
        <div className="grid w-full grid-cols-5 gap-2">
          {visibleThumbs.map((img, index) => (
            <button
              key={img.id}
              type="button"
              onClick={() => mainSwiper?.slideTo(index)}
              aria-label={`نمایش تصویر ${index + 1}`}
              className={`aspect-square overflow-hidden rounded transition ${
                activeIndex === index
                  ? "ring-2 ring-slate-900"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              <ShowImage
                alt={`${slug}-thumb-${index}`}
                src={img.small}
                width={100}
                height={100}
                className="h-full w-full object-cover"
              />
            </button>
          ))}

          {hasMore && (
            <button
              type="button"
              onClick={() => openModal(activeIndex)}
              className="flex aspect-square flex-col items-center justify-center gap-1 rounded border border-slate-200 bg-slate-50 text-xs text-slate-600 transition hover:bg-slate-100"
            >
              <span className="text-sm font-semibold">
                {images.length - MAX_THUMBS}+
              </span>
              <span>همه موارد</span>
            </button>
          )}
        </div>
      )}

      {/* مودال */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[100] flex flex-col bg-black/90"
          onClick={() => setModalOpen(false)}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setModalOpen(false);
            }}
            className="absolute left-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20"
            aria-label="بستن"
          >
            ×
          </button>

          {/* تصویر بزرگ */}
          <div className="flex min-h-0 flex-1 items-center px-4 pt-16">
            <Swiper
              modules={[Navigation, Keyboard, Thumbs]}
              navigation
              keyboard
              dir="rtl"
              initialSlide={startIndex}
              slidesPerView={1}
              thumbs={{
                swiper:
                  modalThumbs && !modalThumbs.destroyed ? modalThumbs : null,
              }}
              className="h-full w-full"
            >
              {images.map((img, index) => (
                <SwiperSlide key={img.id}>
                  <div className="flex h-full items-center justify-center">
                    <img
                      src={fullSrc(img.large)}
                      alt={`${slug}-full-${index}`}
                      onClick={(e) => e.stopPropagation()}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* تصاویر کوچک پایین مودال (همه‌ی عکس‌ها) */}
          {images.length > 1 && (
            <div
              className="shrink-0 px-4 pb-4 pt-2"
              onClick={(e) => e.stopPropagation()}
            >
              <Swiper
                modules={[Thumbs]}
                dir="rtl"
                onSwiper={setModalThumbs}
                initialSlide={startIndex}
                watchSlidesProgress
                slidesPerView="auto"
                spaceBetween={8}
                centerInsufficientSlides
                className="mx-auto max-w-2xl"
              >
                {images.map((img, index) => (
                  <SwiperSlide
                    key={img.id}
                    className="!h-16 !w-16 cursor-pointer overflow-hidden rounded opacity-50 transition-opacity [&.swiper-slide-thumb-active]:opacity-100 [&.swiper-slide-thumb-active]:ring-2 [&.swiper-slide-thumb-active]:ring-white"
                  >
                    <img
                      src={fullSrc(img.small)}
                      alt={`${slug}-thumb-${index}`}
                      className="h-full w-full object-cover"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default GallerySlider;
