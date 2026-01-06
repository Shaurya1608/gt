import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Gamepad2 } from "lucide-react";
import "swiper/css";
import "swiper/css/free-mode";
import { FreeMode } from "swiper/modules";

const CategorySwiper = ({
  categories = [],
  activeCategory,
  onChange,
}) => {
  const firstId = categories[0]?.id;
  const [localActive, setLocalActive] = useState(firstId);

  useEffect(() => {
    if (!activeCategory && categories.length > 0) {
      setLocalActive(categories[0].id);
    }
  }, [categories, activeCategory]);

  const currentActive = activeCategory ?? localActive;

  const handleClick = (id) => {
    setLocalActive(id);
    onChange?.(id);
  };

  if (!categories.length) {
    return null;
  }

  return (
    <section className="mt-10 sm:mt-12 px-4 sm:px-6 lg:px-8">
      <div className="mb-4 flex items-center gap-3">
        <Gamepad2 className="h-5 w-5 sm:h-6 sm:w-6 text-purple-400" />
        <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-white">
          Choose Your Game
        </h3>
      </div>

      <Swiper
        modules={[FreeMode]}
        slidesPerView="auto"
        spaceBetween={12}
        breakpoints={{
          640: {
            spaceBetween: 16,
          },
          1024: {
            spaceBetween: 20,
          },
        }}
        freeMode={{
          enabled: true,
          momentumRatio: 0.3,
          momentumBounceRatio: 0.9,
        }}
        resistanceRatio={0.6}
        speed={400}
        className="w-full"
      >
        {categories.map((cat) => (
          <SwiperSlide key={cat.id} className="!w-20 sm:!w-24 md:!w-28">
            <button
              type="button"
              onClick={() => handleClick(cat.id)}
              className="flex flex-col items-center gap-2 cursor-pointer group w-full"
            >
              <div
                className={[
                  "h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 rounded-2xl border-2 overflow-hidden flex items-center justify-center transition-all transform duration-300",
                  currentActive === cat.id
                    ? "bg-linear-to-br from-purple-500 via-purple-400 to-indigo-500 border-purple-300 shadow-lg shadow-purple-500/60 scale-105 ring-2 ring-purple-400/50"
                    : "bg-linear-to-br from-gray-700 to-gray-900 border-gray-600 hover:border-gray-500 hover:scale-105 group-hover:shadow-lg group-hover:shadow-gray-700/50",
                ].join(" ")}
              >
                {cat.image && (
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                )}
              </div>

              <p
                className={[
                  "text-[10px] sm:text-xs md:text-sm font-bold text-center line-clamp-2 transition-colors duration-300",
                  currentActive === cat.id
                    ? "text-purple-300"
                    : "text-gray-400 group-hover:text-gray-300",
                ].join(" ")}
              >
                {cat.name}
              </p>

              {currentActive === cat.id && (
                <div className="h-1 w-8 sm:w-10 bg-linear-to-r from-purple-500 to-pink-500 rounded-full animate-pulse" />
              )}
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default CategorySwiper;
