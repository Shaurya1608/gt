    // src/components/home/HeroSwiper.jsx
    import { useState } from "react";
    import { Swiper, SwiperSlide } from "swiper/react";
    import "swiper/css";
    import "swiper/css/pagination";
    import { Pagination } from "swiper/modules";

    const slides = [
    {
        id: 1,
        titleTop: "NEW MISSIONS",
        titleBottom: "AVAILABLE !!!",
        cta: "EXPLORE MISSIONS",
    },
    {
        id: 2,
        titleTop: "JOIN TOURNAMENT",
        titleBottom: "THIS WEEKEND",
        cta: "JOIN NOW",
    },
    ];

    const HeroSwiper = () => {
    const [swiperRef, setSwiperRef] = useState(null);

    return (
        <div className="px-4 mt-6">
        <div className="relative">
            <Swiper
            onSwiper={setSwiperRef}
            modules={[Pagination]}
            pagination={{
                clickable: true,
            }}
            spaceBetween={24}
            slidesPerView={1}
            className="rounded-[30px]"
            >
            {slides.map((slide) => (
                <SwiperSlide key={slide.id}>
                <div className="rounded-[30px] p-0.5 bg-linear-to-r from-purple-500 via-purple-400 to-indigo-500 shadow-[0_0_45px_rgba(168,85,247,0.8)]">
                    <div className="rounded-[28px] bg-black/80 px-6 py-7 flex flex-col justify-between min-h-52.5">
                    <h2 className="text-[26px] leading-tight font-extrabold tracking-tight">
                        <span className="block text-purple-200">
                        {slide.titleTop}
                        </span>
                        <span className="block text-cyan-300 mt-1">
                        {slide.titleBottom}
                        </span>
                    </h2>

                    <button className="mt-6 inline-flex items-center justify-center rounded-md border border-purple-300 px-5 py-2 text-xs font-semibold text-purple-100 tracking-wide">
                        {slide.cta}
                    </button>
                    </div>
                </div>
                </SwiperSlide>
            ))}
            </Swiper>

            {/* left arrow */}
            <button
            type="button"
            onClick={() => swiperRef?.slidePrev()}
            className="absolute left-3 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-black/70 border border-purple-400 text-purple-200 flex items-center justify-center text-sm z-10"
            >
            {"<"}
            </button>

            {/* right arrow */}
            <button
            type="button"
            onClick={() => swiperRef?.slideNext()}
            className="absolute right-3 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-black/70 border border-purple-400 text-purple-200 flex items-center justify-center text-sm z-10"
            >
            {">"}
            </button>
        </div>
        </div>
    );
    };

    export default HeroSwiper;
