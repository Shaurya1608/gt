import { useState, useEffect } from "react";
import { Flame, Zap, TrendingUp, Users, Trophy, Clock } from "lucide-react";
import Header from "../components/header/Header";
import HeroSwiper from "../components/home/HeroSwiper";
import CategorySwiper from "../components/home/CategorySwiper";
import MissionCard from "../components/home/MissionCard";
import SeasonPassCard from "../components/home/SeasonPassCard";
import BottomNav from "../components/navigation/BottomNav";
import { missions } from "../data/missions";
import { categories } from "../data/categories";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const Home = () => {
  const [avatarUrl, setAvatarUrl] = useState(
    localStorage.getItem("avatarUrl")
  );

  useEffect(() => {
    setAvatarUrl(localStorage.getItem("avatarUrl"));
  }, []);

  useEffect(() => {
    const handleFocus = () => {
      setAvatarUrl(localStorage.getItem("avatarUrl"));
    };

    window.addEventListener("focus", handleFocus);
    return () => window.removeEventListener("focus", handleFocus);
  }, []);

  const [activeCategoryId, setActiveCategoryId] = useState(
    categories[0]?.id
  );

  const filteredMissions = missions.filter(
    (m) => m.categoryId === activeCategoryId  
  );

  const handleCategoryChange = (id) => setActiveCategoryId(id);

  const handleStartMission = (mission) => {
    console.log("Start mission", mission.id);
  };

  // Featured tournaments/events
  const featuredEvents = [
    {
      id: 1,
      title: "Weekly Battle Royale Championship",
      prize: "50,000 GTC",
      participants: "1,243",
      endTime: "2d 5h",
      icon: Flame,
      color: "from-red-500 to-orange-500",
    },
    {
      id: 2,
      title: "Speedrun Challenge",
      prize: "25,000 GTC",
      participants: "856",
      endTime: "1d 12h",
      icon: Zap,
      color: "from-yellow-500 to-yellow-600",
    },
    {
      id: 3,
      title: "Community Spotlight",
      prize: "15,000 GTC",
      participants: "2,145",
      endTime: "3d 8h",
      icon: Trophy,
      color: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white flex justify-center">
      <div className="w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl mx-auto bg-black pb-20">
        
        {/* HEADER */}
        <div className="px-4 sm:px-6 lg:px-8 pt-4">
          <Header
            userName="Destu"
            balance={3440}
            avatarUrl={avatarUrl}
            unreadCount={3}
          />
        </div>

        {/* HERO SWIPER + SEASON PASS (side by side on desktop) */}
        <section className="mt-6 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {/* Left: Hero Swiper (takes 2 cols on desktop) */}
            <div className="lg:col-span-2">
              <HeroSwiper />
            </div>

            {/* Right: Season Pass Card (takes 1 col on desktop) */}
            <div className="lg:col-span-1 flex">
              <SeasonPassCard
                seasonTitle="Season 1 : Rise Of Paradise"
                seasonSubtitle="To End Season"
                freePassPercent={50}
                premiumPassPercent={33}
                premiumPrice="₹49"
              />
            </div>
          </div>
        </section>

        {/* ACTION BUTTONS (below on mobile, beside on desktop) */}
        <section className="mt-6 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
            <button className="group relative overflow-hidden rounded-lg sm:rounded-xl bg-linear-to-br from-purple-600 to-purple-800 p-0.5 hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 w-full">
              <div className="relative rounded-lg sm:rounded-xl bg-black/90 p-3 sm:p-4 flex flex-col items-center justify-center">
                <span className="text-xs sm:text-sm font-bold text-white text-center group-hover:text-purple-200 transition">
                  🚀 Start Today's Mission
                </span>
              </div>
            </button>

            <button className="group relative overflow-hidden rounded-lg sm:rounded-xl bg-linear-to-br from-yellow-600 to-orange-700 p-0.5 hover:shadow-lg hover:shadow-yellow-500/50 transition-all duration-300 w-full">
              <div className="relative rounded-lg sm:rounded-xl bg-black/90 p-3 sm:p-4 flex flex-col items-center justify-center">
                <span className="text-xs sm:text-sm font-bold text-white text-center group-hover:text-yellow-200 transition">
                  ⚡ Activate Boost
                </span>
              </div>
            </button>
          </div>
        </section>

        {/* CATEGORY SWIPER */}
        <CategorySwiper
          categories={categories}
          activeCategory={activeCategoryId}
          onChange={handleCategoryChange}
        />

        {/* FEATURED EVENTS/TOURNAMENTS SECTION */}
        <section className="mt-10 px-4 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold flex items-center gap-2">
              <Flame className="h-6 w-6 sm:h-7 sm:w-7 text-red-500" />
              Active Events
            </h2>
            <button className="text-xs sm:text-sm text-purple-400 hover:text-purple-300 transition">
              See all →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {featuredEvents.map((event) => {
              const IconComponent = event.icon;
              return (
                <div
                  key={event.id}
                  className={`group bg-linear-to-br ${event.color} p-0.5 rounded-2xl hover:shadow-lg hover:shadow-${event.color.split(" ")[1]}/50 transition-all duration-300`}
                >
                  <div className="rounded-2xl bg-black/90 p-4 sm:p-5 h-full">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="text-[10px] sm:text-xs text-gray-400 mb-1">Featured Event</p>
                        <h3 className="text-sm sm:text-base font-bold text-white line-clamp-2 group-hover:text-purple-200 transition">
                          {event.title}
                        </h3>
                      </div>
                      <IconComponent className="h-5 w-5 sm:h-6 sm:w-6 text-yellow-400 shrink-0" />
                    </div>

                    <div className="space-y-2 text-xs sm:text-sm">
                      <div className="flex items-center gap-2 text-yellow-400 font-semibold">
                        💰 {event.prize}
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        <Users className="h-3 w-3 sm:h-4 sm:w-4" />
                        {event.participants} competing
                      </div>
                      <div className="flex items-center gap-2 text-orange-400">
                        <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                        {event.endTime} left
                      </div>
                    </div>

                    <button className="w-full mt-3 px-3 py-1.5 rounded-lg bg-linear-to-r from-purple-500 to-pink-500 text-white text-[10px] sm:text-xs font-semibold hover:from-purple-600 hover:to-pink-600 transition">
                      Join Event
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* TRENDING MISSIONS SECTION */}
        <section className="mt-10 px-4 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold flex items-center gap-2">
              <TrendingUp className="h-6 w-6 sm:h-7 sm:w-7 text-cyan-500" />
              Trending Missions
            </h2>
            <button className="text-xs sm:text-sm text-purple-400 hover:text-purple-300 transition">
              See all →
            </button>
          </div>

          <Swiper slidesPerView="auto" spaceBetween={16} className="w-full">
            {missions.slice(0, 6).map((mission) => (
              <SwiperSlide key={mission.id} className="!w-48 sm:!w-56 md:!w-64">
                <MissionCard mission={mission} onStart={handleStartMission} />
              </SwiperSlide>
            ))}
          </Swiper>
        </section>

        {/* LEADERBOARD PREVIEW SECTION */}
        <section className="mt-10 px-4 sm:px-6 lg:px-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold flex items-center gap-2">
              <Trophy className="h-6 w-6 sm:h-7 sm:w-7 text-yellow-500" />
              Top Players This Week
            </h2>
            <button className="text-xs sm:text-sm text-purple-400 hover:text-purple-300 transition">
              View leaderboard →
            </button>
          </div>

          <div className="space-y-2">
            {[
              { rank: 1, name: "ProGamer_X", score: "2,450 pts", avatar: "🥇" },
              { rank: 2, name: "SkyWalker", score: "2,180 pts", avatar: "🥈" },
              { rank: 3, name: "NovaStrike", score: "1,920 pts", avatar: "🥉" },
              { rank: 4, name: "Crimson Edge", score: "1,740 pts", avatar: "4️⃣" },
              { rank: 5, name: "Ghost Shadow", score: "1,590 pts", avatar: "5️⃣" },
            ].map((player) => (
              <div
                key={player.rank}
                className="flex items-center gap-3 p-3 sm:p-4 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500/50 hover:bg-white/10 transition group cursor-pointer"
              >
                <div className="text-xl sm:text-2xl font-bold text-yellow-400 w-8">
                  {player.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm sm:text-base font-semibold text-white group-hover:text-purple-200 transition">
                    {player.name}
                  </p>
                </div>
                <div className="text-xs sm:text-sm font-bold text-purple-400">
                  {player.score}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROMOTIONAL BANNER */}
        <section className="mt-10 px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-pink-500/30 to-purple-500/30 border border-purple-500/50 p-6 sm:p-8">
            {/* Animated background */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.8),rgba(168,85,247,0))]" />
            </div>

            <div className="relative z-10">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2">
                Get 50% Bonus on First Purchase! 🎁
              </h3>
              <p className="text-sm sm:text-base text-gray-300 mb-4">
                Use code WELCOME50 to claim your rewards now
              </p>
              <button className="px-6 sm:px-8 py-2 sm:py-3 rounded-lg bg-linear-to-r from-purple-500 to-pink-500 text-white font-bold text-sm sm:text-base hover:from-purple-600 hover:to-pink-600 transition">
                Claim Reward
              </button>
            </div>
          </div>
        </section>

        <BottomNav />
      </div>
    </div>
  );
};

export default Home;
