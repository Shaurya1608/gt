import { useState, useEffect } from "react";
import Header from "../components/header/Header";
import HeroSwiper from "../components/home/HeroSwiper";
import CategorySwiper from "../components/home/CategorySwiper";
import MissionCard from "../components/home/MissionCard";
import BottomNav from "../components/navigation/BottomNav";
import { missions } from "../data/missions";
import { categories } from "../data/categories";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const Home = () => {

  // ⭐ avatar stays in sync with Profile Page
  const [avatarUrl, setAvatarUrl] = useState(
    localStorage.getItem("avatarUrl")
  );

  // load stored avatar on first render
  useEffect(() => {
    setAvatarUrl(localStorage.getItem("avatarUrl"));
  }, []);

  // auto-update when user comes back from Profile Page
  useEffect(() => {
    const handleFocus = () => {
      setAvatarUrl(localStorage.getItem("avatarUrl"));
    };

    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, []);

  // category state
  const [activeCategoryId, setActiveCategoryId] = useState(
    categories[0]?.id
  );

  const filteredMissions = missions.filter(
    (m) => m.categoryId === activeCategoryId
  );

  const allMissions = missions.slice(0, 2);

  const handleCategoryChange = (id) => setActiveCategoryId(id);

  const handleStartMission = (mission) => {
    console.log("Start mission", mission.id);
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center">
      <div className="w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl mx-auto bg-black pb-20 px-4 sm:px-6 lg:px-8">

        {/* ⭐ Header now uses synced avatar */}
        <Header
          userName="Destu"
          balance={3440}
          avatarUrl={avatarUrl}
          unreadCount={3}
        />

        <HeroSwiper />

        <CategorySwiper
          categories={categories}
          activeCategory={activeCategoryId}
          onChange={handleCategoryChange}
        />

        {/* All missions */}
        <section className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold">All missions</h3>
            <button className="text-xs sm:text-sm md:text-base text-purple-300">
              See all &gt;
            </button>
          </div>

          <Swiper slidesPerView="auto" spaceBetween={16}>
            {missions.map((mission) => (
              <SwiperSlide key={mission.id} className="w-48!">
                <MissionCard mission={mission} onStart={handleStartMission} />
              </SwiperSlide>
            ))}
          </Swiper>
        </section>

        <BottomNav />
      </div>
    </div>
  );
};

export default Home;
