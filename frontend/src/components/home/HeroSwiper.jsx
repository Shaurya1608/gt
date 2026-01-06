import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { ChevronLeft, ChevronRight, Zap, Users } from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";

const slides = [
  {
    id: 1,
    titleTop: "🔥 NEW MISSIONS",
    titleBottom: "AVAILABLE NOW",
    description: "Join thousands of gamers and earn massive rewards!",
    cta: "EXPLORE MISSIONS",
    badge: "Limited Time",
    bgGradient: "from-purple-600 via-purple-500 to-indigo-600",
    participants: "1,243",
  },
  {
    id: 2,
    titleTop: "🏆 TOURNAMENT",
    titleBottom: "THIS WEEKEND",
    description: "Compete for 50,000 GTC prize pool",
    cta: "JOIN NOW",
    badge: "Prize Pool: 50K",
    bgGradient: "from-red-600 via-red-500 to-orange-600",
    participants: "856",
  },
  {
    id: 3,
    titleTop: "⚡ SPEEDRUN",
    titleBottom: "CHALLENGE",
    description: "Test your gaming skills and rank up fast",
    cta: "COMPETE",
    badge: "Trending",
    bgGradient: "from-yellow-600 via-yellow-500 to-orange-600",
    participants: "2,145",
  },
];

const HeroSwiper = () => {
  const [swiperRef, setSwiperRef] = useState(null);

  return (
    <div className="px-1 sm:px-6 lg:px-8 mt-4 sm:mt-2">
      <div className="relative max-w-6xl mx-auto"> {/* constrain hero width on large screens */}
        <Swiper
          onSwiper={setSwiperRef}
          modules={[Pagination]}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          spaceBetween={24}
          slidesPerView={1}
          className="rounded-3xl"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className={`rounded-3xl p-0.5 bg-linear-to-r ${slide.bgGradient} shadow-2xl hover:shadow-[0_0_50px_rgba(168,85,247,1)] transition-all duration-300`}>
                <div className="rounded-[22px] sm:rounded-[28px] bg-black/85 px-6 sm:px-8 lg:px-10 py-3 sm:py-4 lg:py-4 flex flex-col justify-between min-h-28 sm:min-h-32 md:min-h-32 relative overflow-hidden group">
                  
                  {/* Animated background elements */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-linear-to-br from-purple-500 to-transparent rounded-full filter blur-3xl transform group-hover:scale-110 transition-transform duration-300" />
                  </div>

                  <div className="relative z-10">
                    {/* Badge */}
                    <div className="inline-block mb-2">
                      <span className="px-2 py-0.5 sm:py-1 rounded-full bg-white/10 border border-white/20 text-[9px] sm:text-xs font-bold text-cyan-300 backdrop-blur-sm">
                        {slide.badge}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className=" text-lg sm:text-xl md:text-2xl lg:text-3xl leading-snug font-extrabold tracking-tight mb-1 sm:mb-2">
                      <span className=" text-white">
                        {slide.titleTop}
                      </span>
                      <span className="ml-2.5 text-transparent bg-clip-text bg-linear-to-r from-cyan-300 to-purple-300 mt-0.5">
                        {slide.titleBottom}
                      </span>
                    </h2>

                    {/* Description */}
                    <p className="text-[10px] sm:text-xs text-gray-300 mb-3 sm:mb-4 max-w-md line-clamp-2">
                      {slide.description}
                    </p>

                    {/* Stats */}
                    <div className="flex items-center gap-4 mb-3 sm:mb-4">
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3 sm:h-4 sm:w-4 text-cyan-400" />
                        <span className="text-[9px] sm:text-xs font-semibold text-gray-300">
                          {slide.participants}
                        </span>
                      </div>
                      <div className="w-0.5 h-0.5 rounded-full bg-gray-500" />
                      <div className="flex items-center gap-1">
                        <Zap className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-400" />
                        <span className="text-[9px] sm:text-xs font-semibold text-gray-300">
                          High Rewards
                        </span>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <button className="inline-flex items-center gap-1 mt-3 mb-5 sm:gap-2 rounded-lg px-3 sm:px-4 py-1.5 sm:py-2 bg-linear-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold text-[9px] sm:text-xs tracking-wide shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 active:scale-95">
                      {slide.cta}
                      <ChevronRight className="h-3 w-3 sm:h-6 sm:w-6" />
                    </button>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Arrows */}
        {/* <button
          type="button"
          onClick={() => swiperRef?.slidePrev()}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-black/50 hover:bg-black/70 border border-purple-400 text-purple-300 hover:text-purple-200 flex items-center justify-center text-sm sm:text-base z-20 transition-all hover:scale-110"
        >
          <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
        </button> */}

        {/* <button
          type="button"
          onClick={() => swiperRef?.slideNext()}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 h-8 w-8 sm:h-10 sm:w-10 rounded-full bg-black/50 hover:bg-black/70 border border-purple-400 text-purple-300 hover:text-purple-200 flex items-center justify-center text-sm sm:text-base z-20 transition-all hover:scale-110"
        >
          <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
        </button> */}
      </div>
    </div>
  );
};

export default HeroSwiper;
