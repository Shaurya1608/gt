// src/pages/Home.jsx
import { useState } from "react";
import Header from "../components/header/Header";
import HeroSwiper from "../components/home/HeroSwiper";
import CategorySwiper from "../components/home/CategorySwiper";
import MissionCard from "../components/home/MissionCard";
import BottomNav from "../components/navigation/BottomNav";
import { missions } from "../data/missions";
import { categories } from "../data/categories";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const mockUser = {
  name: "Destu",
  balance: 3440,
  avatarUrl: "https://i.pinimg.com/1200x/79/77/f3/7977f3c22598b621835995cf2381ebd7.jpg",
  unreadNotifications: 3,
};

const Home = () => {
  // later: replace categories/missions with data from backend
  const [activeCategoryId, setActiveCategoryId] = useState(
    categories[0]?.id
  );

  // missions for the selected category (for detail screen or later use)
  const filteredMissions = missions.filter(
    (m) => m.categoryId === activeCategoryId
  );

  // first two missions for the "All missions" grid, like Figma
  const allMissions = missions.slice(0, 2);

  const handleCategoryChange = (id) => {
    setActiveCategoryId(id);
    // later: you can trigger an API call here if needed
  };

  const handleStartMission = (mission) => {
    // later: call backend / navigate
    // e.g. startMissionApi(mission.id)
    console.log("Start mission", mission.id);
  };

  return (
    <div className="min-h-screen bg-black text-white flex justify-center">
      <div className="w-full max-w-105 bg-black pb-20">
       <Header
         userName={mockUser.name}
         balance={mockUser.balance}
         avatarUrl={mockUser.avatarUrl}
         unreadCount={mockUser.unreadNotifications}
        />

        <HeroSwiper/>

        <CategorySwiper
          categories={categories}      // later: categoriesFromApi
          activeCategory={activeCategoryId}
          onChange={handleCategoryChange}
        />

        {/* All missions section (home only, 2 cards) */}
        <section className="mt-10 px-4">
             <div className="mb-4 flex items-center justify-between">
              <h3 className="text-xl font-semibold tracking-tight">
               All missions
                </h3>
                <button className="text-xs text-purple-300">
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
