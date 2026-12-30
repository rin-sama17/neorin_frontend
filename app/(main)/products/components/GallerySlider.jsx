"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs, Keyboard } from "swiper/modules";
import InnerImageZoom from "react-inner-image-zoom";
import "react-inner-image-zoom/lib/styles.min.css";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import ShowImage from "@/common/image/ShowImage";

const MAX_THUMBS = 4;
const fa = (n) => n.toLocaleString("fa-IR");

const fullSrc = (src) => {
  if (!src) return "";
  if (src.startsWith("http")) return src;
  return `${process.env.NEXT_PUBLIC_IMAGE_URL}/${src.replace(/\\/g, "/")}`;
};

// عکس اصلی، گالری و عکس سایزها، بدون تکرار
const buildImages = (image, gallery, sizeImages) => {
  const all = [
    image?.indexArray && { id: "main", ...image.indexArray },
    ...(gallery ?? []).map(
      (g) =>
        g?.url?.indexArray && {
          id: `g${g.id}`,
          colorId: g.color_id,
          ...g.url.indexArray,
        },
    ),
    ...(sizeImages ?? []).map(
      (s) =>
        s?.indexArray && { id: `s${s.id}`, sizeIds: [s.id], ...s.indexArray },
    ),
  ].filter(Boolean);

  const unique = new Map();
  all.forEach((img) => {
    const prev = unique.get(img.large);
    if (!prev) return unique.set(img.large, img);
    unique.set(img.large, {
      ...prev,
      colorId: prev.colorId ?? img.colorId,
      sizeIds: [...(prev.sizeIds ?? []), ...(img.sizeIds ?? [])],
    });
  });

  return [...unique.values()];
};

const GallerySlider = ({
  gallery = [],
  slug,
  image,
  sizeImages = [],
  activeSizeId = null,
  activeColorId = null,
}) => {
  const [mainSwiper, setMainSwiper] = useState(null);
  const [modalThumbs, setModalThumbs] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalIndex, setModalIndex] = useState(null);
  const prevSizeId = useRef(activeSizeId);
  const prevColorId = useRef(null);

  const images = buildImages(image, gallery, sizeImages);
  const hasMore = images.length > MAX_THUMBS;
  const modalOpen = modalIndex !== null;

  const slideToMatch = (match) => {
    const index = images.findIndex(match);
    if (index >= 0) mainSwiper.slideTo(index);
  };

  useEffect(() => {
    if (!mainSwiper || mainSwiper.destroyed) return;
    if (prevColorId.current === activeColorId) return;
    prevColorId.current = activeColorId;
    slideToMatch((img) => String(img.colorId) === String(activeColorId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeColorId, mainSwiper]);

  useEffect(() => {
    if (!mainSwiper || mainSwiper.destroyed) return;
    if (prevSizeId.current === activeSizeId) return;
    prevSizeId.current = activeSizeId;
    slideToMatch((img) => img.sizeIds?.includes(activeSizeId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSizeId, mainSwiper]);

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e) => e.key === "Escape" && setModalIndex(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [modalOpen]);

  if (images.length === 0) {
    return (
      <div className="grid h-[70svh] md:h-auto md:aspect-[4/3] w-full place-items-center md:rounded-lg bg-slate-100 text-sm text-slate-400">
        تصویری ثبت نشده است
      </div>
    );
  }

  return (
    <div className="flex w-full min-w-0 flex-col gap-3 md:p-4">
      <div className="relative min-w-0">
        <Swiper
          modules={[Navigation]}
          navigation
          dir="rtl"
          slidesPerView={1}
          onSwiper={setMainSwiper}
          onSlideChange={(s) => setActiveIndex(s.activeIndex)}
          className="w-full [&_.swiper-button-next]:!hidden [&_.swiper-button-prev]:!hidden md:[&_.swiper-button-next]:!flex md:[&_.swiper-button-prev]:!flex"
        >
          {images.map((img, index) => (
            <SwiperSlide key={img.id}>
              <div
                className="h-[70svh] md:h-auto md:aspect-[4/3] w-full cursor-zoom-in overflow-hidden md:rounded-lg bg-slate-50"
                onClick={() => setModalIndex(index)}
              >
                <img
                  src={fullSrc(img.large)}
                  alt={`${slug}-${index}`}
                  className="h-full w-full object-cover md:hidden"
                />
                <div className="hidden h-full md:block">
                  <InnerImageZoom
                    src={fullSrc(img.large)}
                    zoomSrc={fullSrc(img.large)}
                    zoomType="hover"
                    zoomScale={1}
                    className="!block !h-full !w-full"
                    imgAttributes={{
                      className: "h-full w-full object-contain",
                      alt: `${slug}-${index}`,
                    }}
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          type="button"
          onClick={() => setModalIndex(activeIndex)}
          aria-label="بزرگ‌نمایی"
          className="absolute bottom-9 md:bottom-2 left-3 z-10 flex items-center gap-2 rounded-full bg-black/50 px-3 py-1.5 text-sm text-white"
        >
          <i className="fa fa-expand" />
          {fa(activeIndex + 1)} / {fa(images.length)}
        </button>
      </div>

      <div className="hidden md:grid w-full grid-cols-5 gap-2">
        {images.slice(0, MAX_THUMBS).map((img, index) => (
          <button
            key={img.id}
            type="button"
            onClick={() => mainSwiper?.slideTo(index)}
            aria-label={`نمایش تصویر ${index + 1}`}
            className={`aspect-square min-w-0 overflow-hidden rounded border-2 transition ${
              activeIndex === index
                ? "border-slate-900"
                : "border-transparent opacity-70 hover:opacity-100"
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
            onClick={() => setModalIndex(activeIndex)}
            className="flex aspect-square min-w-0 flex-col items-center justify-center rounded border border-slate-200 bg-slate-50 text-xs text-slate-600"
          >
            <span className="text-sm font-semibold">
              +{fa(images.length - MAX_THUMBS)}
            </span>
            همه
          </button>
        )}
      </div>

      {modalOpen &&
        createPortal(
          <div className="fixed inset-0 z-[100] flex h-dvh flex-col bg-black/90">
            <button
              type="button"
              onClick={() => setModalIndex(null)}
              aria-label="بستن"
              className="absolute left-3 top-3 z-10 h-10 w-10 rounded-full bg-white/10 text-2xl text-white"
            >
              ×
            </button>

            <div className="min-h-0 flex-1 px-2 pt-16 sm:px-4">
              <Swiper
                modules={[Navigation, Keyboard, Thumbs]}
                navigation
                keyboard
                dir="rtl"
                initialSlide={modalIndex}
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
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {images.length > 1 && (
              <div className="shrink-0 px-3 pb-4 pt-2">
                <Swiper
                  modules={[Thumbs]}
                  dir="rtl"
                  onSwiper={setModalThumbs}
                  initialSlide={modalIndex}
                  watchSlidesProgress
                  slidesPerView="auto"
                  spaceBetween={8}
                  centerInsufficientSlides
                  className="mx-auto max-w-2xl"
                >
                  {images.map((img, index) => (
                    <SwiperSlide
                      key={img.id}
                      className="!h-14 !w-14 sm:!h-16 sm:!w-16 cursor-pointer overflow-hidden rounded opacity-50 [&.swiper-slide-thumb-active]:opacity-100 [&.swiper-slide-thumb-active]:ring-2 [&.swiper-slide-thumb-active]:ring-white"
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
          </div>,
          document.body,
        )}
    </div>
  );
};

export default GallerySlider;
