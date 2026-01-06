  // src/components/home/CategorySwiper.jsx
  import { useState, useEffect } from "react";
  import { Swiper, SwiperSlide } from "swiper/react";
  import "swiper/css";
  import "swiper/css/free-mode";
  import { FreeMode } from "swiper/modules";

  const CategorySwiper = ({
    categories = [],           // from backend later
    activeCategory,
    onChange,
  }) => {
    // derive a safe initial id from props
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
      onChange?.(id); // parent can update its own state / trigger API calls
    };

    if (!categories.length) {
      return null; // or a skeleton/loader
    }

    return (
      <section className="mt-10 px-4 sm:px-6 lg:px-8">
        <h3 className="mb-4 text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-white">
          Game Category
        </h3>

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
                className="flex flex-col items-center gap-2 cursor-pointer"
              >
                <div
                  className={[
                    "h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 rounded-full border overflow-hidden flex items-center justify-center transition-all",
                    currentActive === cat.id
                      ? "bg-linear-to-br from-purple-500 to-indigo-500 border-purple-300 shadow-[0_0_20px_rgba(168,85,247,0.7)]"
                      : "bg-linear-to-br from-gray-700 to-gray-900 border-gray-600 hover:border-gray-500",
                  ].join(" ")}
                >
                  {cat.image && (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="h-full w-full object-cover"
                    />
                  )}
                </div>

                <p
                  className={[
                    "text-xs sm:text-sm text-center leading-tight line-clamp-2",
                    currentActive === cat.id
                      ? "text-purple-300 font-semibold"
                      : "text-gray-300",
                  ].join(" ")}
                >
                  {cat.name}
                </p>
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    );
  };

  export default CategorySwiper;
